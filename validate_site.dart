import 'dart:io';

void main() {
  final siteDir = Directory(
    'C:/Users/varun/Desktop/VarunWorkSpace/MovonRide/expense_tracker/expense-tracker-website',
  );
  final htmlFiles = [
    'index.html',
    'privacy-policy.html',
    'terms-of-service.html',
    'contact.html',
  ];

  var totalErrors = 0;

  for (final filename in htmlFiles) {
    final file = File('${siteDir.path}/$filename');
    if (!file.existsSync()) {
      stderr.writeln('ERROR: Missing file: $filename');
      totalErrors++;
      continue;
    }

    final content = file.readAsStringSync();

    final tags = [
      'div',
      'section',
      'nav',
      'header',
      'footer',
      'article',
      'main',
      'h1',
      'h2',
      'h3',
      'h4',
      'p',
      'ul',
      'ol',
      'li',
      'table',
      'tr',
      'td',
      'th',
      'span',
      'button',
      'a',
      'script',
      'body',
      'html',
      'head',
    ];

    for (final tag in tags) {
      final opens =
          RegExp('<$tag([ >])', caseSensitive: false).allMatches(content).length;
      final closes =
          RegExp('</$tag>', caseSensitive: false).allMatches(content).length;
      if (opens != closes) {
        stderr.writeln(
          'TAG MISMATCH in $filename: <$tag> (opens: $opens, closes: $closes)',
        );
        totalErrors++;
      }
    }

    for (final m in RegExp(r'src="([^"]+)"').allMatches(content)) {
      final src = m.group(1)!;
      if (src.startsWith('http')) continue;
      if (!File('${siteDir.path}/$src').existsSync()) {
        stderr.writeln('MISSING ASSET in $filename: $src');
        totalErrors++;
      }
    }

    for (final m in RegExp(r'href="([^"#]+)(#[^"]*)?"').allMatches(content)) {
      final href = m.group(1)!;
      if (href.startsWith('http') || href.startsWith('mailto:') || href.isEmpty) {
        continue;
      }
      if (!File('${siteDir.path}/$href').existsSync()) {
        stderr.writeln('MISSING LINK in $filename: $href');
        totalErrors++;
      }
    }
  }

  if (totalErrors == 0) {
    stdout.writeln('ALL CHECKS PASSED: 0 errors across ${htmlFiles.length} pages.');
  } else {
    stderr.writeln('VALIDATION FAILED with $totalErrors error(s).');
    exitCode = 1;
  }
}
