import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';

import 'package:chapel_of_transformation/theme/chapel_theme.dart';

void main() {
  test('Chapel theme uses its blue and gold brand colours', () {
    expect(ChapelTheme.light.colorScheme.primary, const Color(0xFF092B63));
    expect(ChapelTheme.light.colorScheme.secondary, const Color(0xFFE6B323));
  });
}
