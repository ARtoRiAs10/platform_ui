Feature: Platform UI components
  As a developer building on platform_ui
  I want accessible components with predictable keyboard behaviour
  So that every consumer gets correct interaction for free

  Scenario: Tab list keyboard navigation
    Given a tab list with 3 tabs and focus on the last tab
    When I press ArrowRight
    Then focus moves to the first tab

  Scenario: Toast overflow is capped
    Given a toast queue capped at 3
    When I push a fourth toast
    Then only the three newest toasts remain
