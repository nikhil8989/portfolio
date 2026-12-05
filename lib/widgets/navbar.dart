import 'package:material_ui/material_ui.dart';
import 'package:portfolio/data/resume_data.dart';
import 'package:portfolio/theme/app_theme.dart';
import 'package:portfolio/utils/responsive.dart';
import 'package:portfolio/utils/url_helper.dart';

class NavDestination {
  const NavDestination({
    required this.label,
    required this.sectionKey,
  });

  final String label;
  final GlobalKey sectionKey;
}

class PortfolioNavbar extends StatelessWidget implements PreferredSizeWidget {
  const PortfolioNavbar({
    super.key,
    required this.destinations,
    required this.onSelectDestination,
    required this.themeMode,
    required this.onToggleTheme,
  });

  final List<NavDestination> destinations;
  final ValueChanged<GlobalKey> onSelectDestination;
  final ThemeMode themeMode;
  final VoidCallback onToggleTheme;

  @override
  Size get preferredSize => const Size.fromHeight(72);

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final isDark = theme.brightness == Brightness.dark;
    final width = MediaQuery.sizeOf(context).width;
    final isMobile = Responsive.isMobile(context);
    final showDesktopLinks = width >= 920;

    return Container(
      height: preferredSize.height,
      decoration: BoxDecoration(
        color: theme.scaffoldBackgroundColor.withValues(alpha: 0.92),
        border: Border(
          bottom: BorderSide(color: theme.colorScheme.outline),
        ),
      ),
      child: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: Responsive.maxContentWidth),
          child: Padding(
            padding: EdgeInsets.symmetric(horizontal: isMobile ? 16 : 32),
            child: Row(
              children: [
                Flexible(
                  child: InkWell(
                    onTap: () =>
                        onSelectDestination(destinations.first.sectionKey),
                    borderRadius: BorderRadius.circular(8),
                    child: Padding(
                      padding: const EdgeInsets.symmetric(
                        horizontal: 6,
                        vertical: 6,
                      ),
                      child: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          Container(
                            width: 34,
                            height: 34,
                            decoration: BoxDecoration(
                              gradient: LinearGradient(
                                colors: [
                                  theme.colorScheme.primary,
                                  AppColors.secondary,
                                ],
                              ),
                              borderRadius: BorderRadius.circular(9),
                            ),
                            alignment: Alignment.center,
                            child: Text(
                              'NR',
                              style: AppTheme.monoStyle(
                                context,
                                fontSize: 13,
                                fontWeight: FontWeight.w700,
                                color: isDark
                                    ? AppColors.darkBackground
                                    : Colors.white,
                              ),
                            ),
                          ),
                          const SizedBox(width: 10),
                          Flexible(
                            child: Text(
                              ResumeData.profile.name,
                              style: theme.textTheme.titleLarge,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
                const SizedBox(width: 12),
                if (showDesktopLinks) ...[
                  Flexible(
                    flex: 2,
                    child: Align(
                      alignment: Alignment.centerRight,
                      child: SingleChildScrollView(
                        scrollDirection: Axis.horizontal,
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            for (final item in destinations)
                              Padding(
                                padding:
                                    const EdgeInsets.symmetric(horizontal: 2),
                                child: TextButton(
                                  onPressed: () =>
                                      onSelectDestination(item.sectionKey),
                                  child: Text(
                                    item.label,
                                    style: TextStyle(
                                      color: theme.colorScheme.onSurface,
                                      fontWeight: FontWeight.w500,
                                    ),
                                  ),
                                ),
                              ),
                          ],
                        ),
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  IconButton(
                    tooltip:
                        isDark ? 'Switch to light mode' : 'Switch to dark mode',
                    onPressed: onToggleTheme,
                    icon: Icon(
                      isDark
                          ? Icons.light_mode_rounded
                          : Icons.dark_mode_rounded,
                    ),
                  ),
                  const SizedBox(width: 8),
                  FilledButton.icon(
                    onPressed: () => UrlHelper.open(
                      context,
                      ResumeData.profile.resumeAssetWebPath,
                    ),
                    icon: const Icon(Icons.download_rounded, size: 18),
                    label: const Text('Resume'),
                  ),
                ] else ...[
                  const Spacer(),
                  IconButton(
                    tooltip:
                        isDark ? 'Switch to light mode' : 'Switch to dark mode',
                    onPressed: onToggleTheme,
                    icon: Icon(
                      isDark
                          ? Icons.light_mode_rounded
                          : Icons.dark_mode_rounded,
                    ),
                  ),
                  Builder(
                    builder: (scaffoldContext) => IconButton(
                      tooltip: 'Open navigation menu',
                      onPressed: () =>
                          Scaffold.of(scaffoldContext).openEndDrawer(),
                      icon: const Icon(Icons.menu_rounded),
                    ),
                  ),
                ],
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class PortfolioMobileDrawer extends StatelessWidget {
  const PortfolioMobileDrawer({
    super.key,
    required this.destinations,
    required this.onSelectDestination,
  });

  final List<NavDestination> destinations;
  final ValueChanged<GlobalKey> onSelectDestination;

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Drawer(
      backgroundColor: theme.colorScheme.surface,
      child: SafeArea(
        child: Padding(
          padding: const EdgeInsets.all(20),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              Text(
                ResumeData.profile.name,
                style: theme.textTheme.headlineSmall,
              ),
              const SizedBox(height: 4),
              Text(
                ResumeData.profile.title,
                style: theme.textTheme.bodyMedium,
              ),
              const Divider(height: 32),
              for (final item in destinations)
                ListTile(
                  contentPadding: EdgeInsets.zero,
                  title: Text(item.label),
                  trailing: const Icon(Icons.arrow_forward_ios_rounded, size: 14),
                  onTap: () {
                    Navigator.of(context).pop();
                    onSelectDestination(item.sectionKey);
                  },
                ),
              const Spacer(),
              FilledButton.icon(
                onPressed: () {
                  Navigator.of(context).pop();
                  UrlHelper.open(context, ResumeData.profile.resumeAssetWebPath);
                },
                icon: const Icon(Icons.download_rounded),
                label: const Text('Download Resume PDF'),
              ),
            ],
          ),
        ),
      ),
    );
  }
}
