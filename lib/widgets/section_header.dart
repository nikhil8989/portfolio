import 'package:material_ui/material_ui.dart';
import 'package:portfolio/theme/app_theme.dart';

/// Consistent section heading with monospace index badge, title, and subtitle.
class SectionHeader extends StatelessWidget {
  const SectionHeader({
    super.key,
    required this.indexLabel,
    required this.title,
    required this.subtitle,
  });

  final String indexLabel;
  final String title;
  final String subtitle;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Flexible(
              child: Container(
                padding:
                    const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                decoration: BoxDecoration(
                  color: theme.colorScheme.primary.withValues(alpha: 0.12),
                  borderRadius: BorderRadius.circular(999),
                  border: Border.all(
                    color: theme.colorScheme.primary.withValues(alpha: 0.3),
                  ),
                ),
                child: Text(
                  indexLabel,
                  style: AppTheme.monoStyle(context, fontSize: 12),
                ),
              ),
            ),
            const SizedBox(width: 12),
            Container(
              width: 32,
              height: 1.5,
              color: theme.colorScheme.primary.withValues(alpha: 0.4),
            ),
          ],
        ),
        const SizedBox(height: 14),
        Text(
          title,
          style: theme.textTheme.displayMedium,
        ),
        const SizedBox(height: 8),
        ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 680),
          child: Text(
            subtitle,
            style: theme.textTheme.bodyLarge,
          ),
        ),
        const SizedBox(height: 32),
      ],
    );
  }
}

class TechBadge extends StatelessWidget {
  const TechBadge({
    super.key,
    required this.label,
    this.accentColor,
  });

  final String label;
  final Color? accentColor;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final isDark = theme.brightness == Brightness.dark;
    final tint = accentColor ?? theme.colorScheme.primary;

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
      decoration: BoxDecoration(
        color: isDark
            ? tint.withValues(alpha: 0.1)
            : tint.withValues(alpha: 0.08),
        borderRadius: BorderRadius.circular(8),
        border: Border.all(
          color: tint.withValues(alpha: 0.28),
        ),
      ),
      child: Text(
        label,
        style: AppTheme.monoStyle(
          context,
          fontSize: 12,
          color: isDark ? tint : theme.colorScheme.onSurface,
        ),
      ),
    );
  }
}
