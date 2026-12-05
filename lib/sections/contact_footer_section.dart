import 'package:material_ui/material_ui.dart';
import 'package:portfolio/data/resume_data.dart';
import 'package:portfolio/utils/responsive.dart';
import 'package:portfolio/utils/url_helper.dart';
import 'package:portfolio/widgets/section_header.dart';

class ContactFooterSection extends StatelessWidget {
  const ContactFooterSection({super.key});

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    final profile = ResumeData.profile;

    return Container(
      decoration: BoxDecoration(
        border: Border(
          top: BorderSide(color: theme.colorScheme.outline),
        ),
        color: theme.colorScheme.surface.withValues(alpha: 0.55),
      ),
      child: SectionContainer(
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            const SectionHeader(
              indexLabel: '05 // CONTACT',
              title: "Let's Build Something High-Performance",
              subtitle:
                  'Open to Senior Flutter / Mobile Architect roles, cross-platform consulting, and technical leadership opportunities.',
            ),
            Wrap(
              spacing: 12,
              runSpacing: 12,
              children: [
                FilledButton.icon(
                  onPressed: () =>
                      UrlHelper.open(context, 'mailto:${profile.email}'),
                  icon: const Icon(Icons.email_rounded, size: 18),
                  label: Text(profile.email),
                ),
                OutlinedButton.icon(
                  onPressed: () =>
                      UrlHelper.open(context, profile.resumeAssetWebPath),
                  icon: const Icon(Icons.download_rounded, size: 18),
                  label: const Text('Download Resume PDF'),
                ),
                if (profile.githubUrl != null && profile.githubUrl!.isNotEmpty)
                  OutlinedButton.icon(
                    onPressed: () =>
                        UrlHelper.open(context, profile.githubUrl!),
                    icon: const Icon(Icons.code_rounded, size: 18),
                    label: const Text('GitHub'),
                  ),
                if (profile.linkedinUrl != null &&
                    profile.linkedinUrl!.isNotEmpty)
                  OutlinedButton.icon(
                    onPressed: () =>
                        UrlHelper.open(context, profile.linkedinUrl!),
                    icon: const Icon(Icons.work_outline_rounded, size: 18),
                    label: const Text('LinkedIn'),
                  ),
              ],
            ),
            const SizedBox(height: 36),
            const Divider(),
            const SizedBox(height: 18),
            SizedBox(
              width: double.infinity,
              child: Wrap(
                spacing: 12,
                runSpacing: 8,
                alignment: WrapAlignment.spaceBetween,
                children: [
                  Text(
                    '© ${DateTime.now().year} ${profile.name} • Built with Flutter Web',
                    style: theme.textTheme.bodyMedium,
                  ),
                  Text(
                    profile.location,
                    style: theme.textTheme.bodyMedium,
                  ),
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }
}
