import 'package:material_ui/material_ui.dart';

/// Immutable data models for Nikhil Rathore's portfolio.
/// Keeping models strongly typed and decoupled from UI widgets ensures
/// content edits never impact layout, routing, or other sections.

class HighlightMetric {
  const HighlightMetric({
    required this.value,
    required this.label,
    required this.icon,
  });

  final String value;
  final String label;
  final IconData icon;
}

class ContactLink {
  const ContactLink({
    required this.label,
    required this.url,
    required this.icon,
    this.isPrimary = false,
  });

  final String label;
  final String url;
  final IconData icon;
  final bool isPrimary;
}

class ProfileSummary {
  const ProfileSummary({
    required this.name,
    required this.title,
    required this.tagline,
    required this.summary,
    required this.location,
    required this.email,
    required this.resumeAssetWebPath,
    required this.metrics,
    required this.coreCompetencies,
    this.githubUrl,
    this.linkedinUrl,
  });

  final String name;
  final String title;
  final String tagline;
  final String summary;
  final String location;
  final String email;
  final String resumeAssetWebPath;
  final List<HighlightMetric> metrics;
  final List<String> coreCompetencies;
  final String? githubUrl;
  final String? linkedinUrl;
}

class ExperienceItem {
  const ExperienceItem({
    required this.company,
    required this.role,
    required this.location,
    required this.period,
    required this.isCurrent,
    required this.highlights,
    required this.techTags,
  });

  final String company;
  final String role;
  final String location;
  final String period;
  final bool isCurrent;
  final List<String> highlights;
  final List<String> techTags;
}

class ProjectItem {
  const ProjectItem({
    required this.id,
    required this.title,
    required this.subtitle,
    required this.domain,
    required this.accentColorHex,
    required this.overview,
    required this.keyHighlights,
    required this.technicalContributions,
    required this.techStack,
    required this.icon,
  });

  final String id;
  final String title;
  final String subtitle;
  final String domain;
  final int accentColorHex;
  final String overview;
  final List<String> keyHighlights;
  final List<String> technicalContributions;
  final List<String> techStack;
  final IconData icon;
}

class SkillCategory {
  const SkillCategory({
    required this.title,
    required this.icon,
    required this.skills,
  });

  final String title;
  final IconData icon;
  final List<String> skills;
}

class EducationItem {
  const EducationItem({
    required this.institution,
    required this.university,
    required this.location,
    required this.degree,
    required this.period,
    required this.gpa,
  });

  final String institution;
  final String university;
  final String location;
  final String degree;
  final String period;
  final String gpa;
}
