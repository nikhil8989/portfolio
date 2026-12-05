import 'package:flutter/foundation.dart';
import 'package:material_ui/material_ui.dart';
import 'package:google_fonts/google_fonts.dart';

/// Centralized color tokens and ThemeData builders for light and dark modes.
abstract final class AppColors {
  // Dark palette (default engineering theme)
  static const Color darkBackground = Color(0xFF0B1120);
  static const Color darkSurface = Color(0xFF111827);
  static const Color darkSurfaceElevated = Color(0xFF1E293B);
  static const Color darkBorder = Color(0xFF1E293B);
  static const Color darkTextPrimary = Color(0xFFF8FAFC);
  static const Color darkTextSecondary = Color(0xFF94A3B8);

  // Light palette
  static const Color lightBackground = Color(0xFFF8FAFC);
  static const Color lightSurface = Color(0xFFFFFFFF);
  static const Color lightSurfaceElevated = Color(0xFFF1F5F9);
  static const Color lightBorder = Color(0xFFE2E8F0);
  static const Color lightTextPrimary = Color(0xFF0F172A);
  static const Color lightTextSecondary = Color(0xFF475569);

  // Brand accents (Flutter-inspired sky blue & indigo)
  static const Color primary = Color(0xFF38BDF8);
  static const Color primaryDark = Color(0xFF0284C7);
  static const Color secondary = Color(0xFF818CF8);
  static const Color success = Color(0xFF34D399);
}

abstract final class AppTheme {
  static ThemeData dark() => _buildTheme(Brightness.dark);
  static ThemeData light() => _buildTheme(Brightness.light);

  static ThemeData _buildTheme(Brightness brightness) {
    // Prevent network font fetches during VM widget tests while enabling
    // Google Fonts on Flutter Web.
    GoogleFonts.config.allowRuntimeFetching = kIsWeb;

    final isDark = brightness == Brightness.dark;
    final background =
        isDark ? AppColors.darkBackground : AppColors.lightBackground;
    final surface = isDark ? AppColors.darkSurface : AppColors.lightSurface;
    final textPrimary =
        isDark ? AppColors.darkTextPrimary : AppColors.lightTextPrimary;
    final textSecondary =
        isDark ? AppColors.darkTextSecondary : AppColors.lightTextSecondary;
    final primary = isDark ? AppColors.primary : AppColors.primaryDark;
    final border = isDark ? AppColors.darkBorder : AppColors.lightBorder;

    final baseTextTheme = ThemeData(brightness: brightness).textTheme;
    final interFamily = GoogleFonts.inter().fontFamily;
    final displayFamily = GoogleFonts.spaceGrotesk().fontFamily;
    final interTextTheme = baseTextTheme.apply(
      fontFamily: interFamily,
      bodyColor: textPrimary,
      displayColor: textPrimary,
    );

    return ThemeData(
      useMaterial3: true,
      brightness: brightness,
      fontFamily: interFamily,
      scaffoldBackgroundColor: background,
      colorScheme: ColorScheme(
        brightness: brightness,
        primary: primary,
        onPrimary: isDark ? AppColors.darkBackground : Colors.white,
        secondary: AppColors.secondary,
        onSecondary: Colors.white,
        error: const Color(0xFFEF4444),
        onError: Colors.white,
        surface: surface,
        onSurface: textPrimary,
        outline: border,
      ),
      textTheme: interTextTheme.copyWith(
        displayLarge: TextStyle(
          fontFamily: displayFamily,
          fontSize: 48,
          fontWeight: FontWeight.w700,
          letterSpacing: -1.2,
          color: textPrimary,
          height: 1.1,
        ),
        displayMedium: TextStyle(
          fontFamily: displayFamily,
          fontSize: 34,
          fontWeight: FontWeight.w700,
          letterSpacing: -0.8,
          color: textPrimary,
          height: 1.2,
        ),
        headlineSmall: TextStyle(
          fontFamily: displayFamily,
          fontSize: 22,
          fontWeight: FontWeight.w600,
          color: textPrimary,
        ),
        titleLarge: TextStyle(
          fontFamily: displayFamily,
          fontSize: 18,
          fontWeight: FontWeight.w600,
          color: textPrimary,
        ),
        bodyLarge: interTextTheme.bodyLarge?.copyWith(
          fontSize: 16,
          height: 1.65,
          color: textSecondary,
        ),
        bodyMedium: interTextTheme.bodyMedium?.copyWith(
          fontSize: 14,
          height: 1.6,
          color: textSecondary,
        ),
      ),
      cardTheme: CardThemeData(
        color: surface,
        elevation: 0,
        shape: RoundedRectangleBorder(
          borderRadius: BorderRadius.circular(16),
          side: BorderSide(color: border),
        ),
      ),
      dividerTheme: DividerThemeData(color: border, thickness: 1),
    );
  }

  static TextStyle monoStyle(
    BuildContext context, {
    double fontSize = 12,
    FontWeight fontWeight = FontWeight.w500,
    Color? color,
  }) {
    GoogleFonts.config.allowRuntimeFetching = kIsWeb;
    return GoogleFonts.jetBrainsMono(
      fontSize: fontSize,
      fontWeight: fontWeight,
      color: color ?? Theme.of(context).colorScheme.primary,
    );
  }
}
