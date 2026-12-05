import 'package:material_ui/material_ui.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:portfolio/app.dart';

void main() {
  testWidgets('renders portfolio cleanly on desktop viewport and opens project modal',
      (WidgetTester tester) async {
    tester.view.physicalSize = const Size(1440, 900);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    await tester.pumpWidget(const PortfolioApp());
    await tester.pumpAndSettle();

    expect(find.text('Nikhil Rathore'), findsWidgets);
    expect(find.text('Work Experience'), findsOneWidget);
    expect(find.text('Production Systems & Case Studies'), findsOneWidget);
    expect(find.text('Pharma CRM'), findsOneWidget);
    expect(find.text('VitBite'), findsOneWidget);
    expect(find.text('Square'), findsOneWidget);
    expect(find.text('Oh Demand Food Delivery'), findsOneWidget);

    // Open project detail dialog for the first project card.
    final detailsButton =
        find.text('View Architecture & Contributions').first;
    await tester.ensureVisible(detailsButton);
    await tester.tap(detailsButton);
    await tester.pumpAndSettle();

    expect(find.text('Architecture & Product Highlights'), findsOneWidget);
    expect(find.text('Technical Contributions'), findsOneWidget);

    // Close dialog.
    await tester.tap(find.byTooltip('Close details'));
    await tester.pumpAndSettle();
    expect(find.text('Architecture & Product Highlights'), findsNothing);
  });

  testWidgets('renders portfolio without overflow on mobile viewport and toggles theme',
      (WidgetTester tester) async {
    tester.view.physicalSize = const Size(390, 844);
    tester.view.devicePixelRatio = 1.0;
    addTearDown(tester.view.resetPhysicalSize);
    addTearDown(tester.view.resetDevicePixelRatio);

    await tester.pumpWidget(const PortfolioApp());
    await tester.pumpAndSettle();

    expect(find.byTooltip('Open navigation menu'), findsOneWidget);

    // Toggle theme from dark to light mode.
    await tester.tap(find.byTooltip('Switch to light mode'));
    await tester.pumpAndSettle();
    expect(find.byTooltip('Switch to dark mode'), findsOneWidget);
  });
}
