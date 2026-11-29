import 'package:flutter/material.dart';

import 'config/app_config.dart';
import 'screens/main_shell.dart';
import 'theme/chapel_theme.dart';

class ChapelApp extends StatelessWidget {
  const ChapelApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: AppConfig.appName,
      debugShowCheckedModeBanner: false,
      theme: ChapelTheme.light,
      home: const MainShell(),
    );
  }
}
