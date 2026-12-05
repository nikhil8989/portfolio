import 'package:material_ui/material_ui.dart';
import 'package:portfolio/data/resume_data.dart';
import 'package:portfolio/sections/contact_footer_section.dart';
import 'package:portfolio/sections/education_section.dart';
import 'package:portfolio/sections/experience_section.dart';
import 'package:portfolio/sections/hero_section.dart';
import 'package:portfolio/sections/projects_section.dart';
import 'package:portfolio/sections/skills_section.dart';
import 'package:portfolio/theme/app_theme.dart';
import 'package:portfolio/utils/responsive.dart';
import 'package:portfolio/widgets/navbar.dart';

class PortfolioApp extends StatefulWidget {
  const PortfolioApp({super.key});

  @override
  State<PortfolioApp> createState() => _PortfolioAppState();
}

class _PortfolioAppState extends State<PortfolioApp> {
  ThemeMode _themeMode = ThemeMode.dark;

  void _toggleTheme() {
    setState(() {
      _themeMode =
          _themeMode == ThemeMode.dark ? ThemeMode.light : ThemeMode.dark;
    });
  }

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: '${ResumeData.profile.name} | ${ResumeData.profile.title}',
      debugShowCheckedModeBanner: false,
      themeMode: _themeMode,
      theme: AppTheme.light(),
      darkTheme: AppTheme.dark(),
      home: PortfolioHomePage(
        themeMode: _themeMode,
        onToggleTheme: _toggleTheme,
      ),
    );
  }
}

class PortfolioHomePage extends StatefulWidget {
  const PortfolioHomePage({
    super.key,
    required this.themeMode,
    required this.onToggleTheme,
  });

  final ThemeMode themeMode;
  final VoidCallback onToggleTheme;

  @override
  State<PortfolioHomePage> createState() => _PortfolioHomePageState();
}

class _PortfolioHomePageState extends State<PortfolioHomePage> {
  final ScrollController _scrollController = ScrollController();
  bool _showScrollToTop = false;

  final GlobalKey _aboutKey = GlobalKey();
  final GlobalKey _experienceKey = GlobalKey();
  final GlobalKey _projectsKey = GlobalKey();
  final GlobalKey _skillsKey = GlobalKey();
  final GlobalKey _educationKey = GlobalKey();
  final GlobalKey _contactKey = GlobalKey();

  late final List<NavDestination> _destinations = [
    NavDestination(label: 'About', sectionKey: _aboutKey),
    NavDestination(label: 'Experience', sectionKey: _experienceKey),
    NavDestination(label: 'Projects', sectionKey: _projectsKey),
    NavDestination(label: 'Skills', sectionKey: _skillsKey),
    NavDestination(label: 'Education', sectionKey: _educationKey),
    NavDestination(label: 'Contact', sectionKey: _contactKey),
  ];

  @override
  void initState() {
    super.initState();
    _scrollController.addListener(_onScroll);
  }

  @override
  void dispose() {
    _scrollController
      ..removeListener(_onScroll)
      ..dispose();
    super.dispose();
  }

  void _onScroll() {
    final shouldShow = _scrollController.offset > 420;
    if (shouldShow != _showScrollToTop) {
      setState(() => _showScrollToTop = shouldShow);
    }
  }

  Future<void> _scrollToSection(GlobalKey key) async {
    final targetContext = key.currentContext;
    if (targetContext == null) return;
    await Scrollable.ensureVisible(
      targetContext,
      duration: const Duration(milliseconds: 520),
      curve: Curves.easeOutCubic,
      alignment: 0.0,
    );
  }

  Future<void> _scrollToTop() async {
    await _scrollController.animateTo(
      0,
      duration: const Duration(milliseconds: 500),
      curve: Curves.easeOutCubic,
    );
  }

  @override
  Widget build(BuildContext context) {
    final isMobile = Responsive.isMobile(context);
    final showDrawer = MediaQuery.sizeOf(context).width < 920;

    return Scaffold(
      appBar: PortfolioNavbar(
        destinations: _destinations,
        onSelectDestination: _scrollToSection,
        themeMode: widget.themeMode,
        onToggleTheme: widget.onToggleTheme,
      ),
      endDrawer: showDrawer
          ? PortfolioMobileDrawer(
              destinations: _destinations,
              onSelectDestination: _scrollToSection,
            )
          : null,
      body: Scrollbar(
        controller: _scrollController,
        thumbVisibility: !isMobile,
        child: SingleChildScrollView(
          controller: _scrollController,
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.stretch,
            children: [
              KeyedSubtree(
                key: _aboutKey,
                child: HeroSection(
                  onExploreProjects: () => _scrollToSection(_projectsKey),
                  onContactPressed: () => _scrollToSection(_contactKey),
                ),
              ),
              const Divider(height: 1),
              KeyedSubtree(
                key: _experienceKey,
                child: const ExperienceSection(),
              ),
              const Divider(height: 1),
              KeyedSubtree(
                key: _projectsKey,
                child: const ProjectsSection(),
              ),
              const Divider(height: 1),
              KeyedSubtree(
                key: _skillsKey,
                child: const SkillsSection(),
              ),
              const Divider(height: 1),
              KeyedSubtree(
                key: _educationKey,
                child: const EducationSection(),
              ),
              KeyedSubtree(
                key: _contactKey,
                child: const ContactFooterSection(),
              ),
            ],
          ),
        ),
      ),
      floatingActionButton: _showScrollToTop
          ? FloatingActionButton.small(
              tooltip: 'Scroll to top',
              onPressed: _scrollToTop,
              child: const Icon(Icons.keyboard_arrow_up_rounded),
            )
          : null,
    );
  }
}
