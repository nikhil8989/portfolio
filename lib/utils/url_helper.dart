import 'package:material_ui/material_ui.dart';
import 'package:url_launcher/url_launcher.dart';

/// Safe URL launcher wrapper that gracefully surfaces errors via SnackBar
/// without crashing or affecting any other part of the application.
abstract final class UrlHelper {
  static Future<void> open(BuildContext context, String rawUrl) async {
    final uri = Uri.tryParse(rawUrl);
    if (uri == null) {
      _showError(context, 'Invalid link: $rawUrl');
      return;
    }

    try {
      final launched = await launchUrl(
        uri,
        mode: LaunchMode.platformDefault,
        webOnlyWindowName: '_blank',
      );
      if (!launched && context.mounted) {
        _showError(context, 'Could not open $rawUrl');
      }
    } catch (_) {
      if (context.mounted) {
        _showError(context, 'Unable to open link right now.');
      }
    }
  }

  static void _showError(BuildContext context, String message) {
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(content: Text(message)),
    );
  }
}
