import 'package:flutter_test/flutter_test.dart';
import 'package:portfolio/data/resume_data.dart';

void main() {
  group('ResumeData integrity', () {
    test('contains profile summary and metrics', () {
      expect(ResumeData.profile.name, 'Nikhil Rathore');
      expect(ResumeData.profile.title, 'Senior Flutter Engineer');
      expect(ResumeData.profile.metrics.length, 4);
      expect(ResumeData.profile.coreCompetencies, isNotEmpty);
    });

    test('contains all four work experiences in chronological order', () {
      expect(ResumeData.experiences.length, 4);
      expect(
        ResumeData.experiences.map((e) => e.company).toList(),
        [
          'Qlambda',
          'Codiant Software Technologies',
          'Imaginar Technologies',
          'TechHelper Technologies',
        ],
      );
      for (final exp in ResumeData.experiences) {
        expect(exp.highlights, isNotEmpty);
        expect(exp.techTags, isNotEmpty);
      }
    });

    test('contains all four projects with technical contributions', () {
      expect(ResumeData.projects.length, 4);
      expect(
        ResumeData.projects.map((p) => p.title).toList(),
        [
          'Pharma CRM',
          'VitBite',
          'Square',
          'Oh Demand Food Delivery',
        ],
      );
      for (final project in ResumeData.projects) {
        expect(project.keyHighlights, isNotEmpty);
        expect(project.technicalContributions, isNotEmpty);
        expect(project.techStack, isNotEmpty);
      }
    });

    test('contains education and categorized skills', () {
      expect(
        ResumeData.education.institution,
        'Sagar Institute of Science and Technology',
      );
      expect(ResumeData.education.gpa, '7.6 / 10');
      expect(ResumeData.skillCategories.length, 5);
      for (final category in ResumeData.skillCategories) {
        expect(category.skills, isNotEmpty);
      }
    });
  });
}
