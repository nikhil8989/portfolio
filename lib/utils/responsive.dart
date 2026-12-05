import 'package:material_ui/material_ui.dart';

/// Shared responsive layout breakpoints and centered content container.
abstract final class Responsive {
  static const double mobileBreakpoint = 680;
  static const double tabletBreakpoint = 1040;
  static const double maxContentWidth = 1140;

  static bool isMobile(BuildContext context) =>
      MediaQuery.sizeOf(context).width < mobileBreakpoint;

  static bool isTablet(BuildContext context) {
    final width = MediaQuery.sizeOf(context).width;
    return width >= mobileBreakpoint && width < tabletBreakpoint;
  }

  static bool isDesktop(BuildContext context) =>
      MediaQuery.sizeOf(context).width >= tabletBreakpoint;

  static EdgeInsets sectionPadding(BuildContext context) {
    final mobile = isMobile(context);
    return EdgeInsets.symmetric(
      horizontal: mobile ? 20 : 32,
      vertical: mobile ? 44 : 68,
    );
  }
}

class SectionContainer extends StatelessWidget {
  const SectionContainer({
    super.key,
    required this.child,
    this.padding,
  });

  final Widget child;
  final EdgeInsetsGeometry? padding;

  @override
  Widget build(BuildContext context) {
    return Center(
      child: ConstrainedBox(
        constraints: const BoxConstraints(maxWidth: Responsive.maxContentWidth),
        child: Padding(
          padding: padding ?? Responsive.sectionPadding(context),
          child: child,
        ),
      ),
    );
  }
}
