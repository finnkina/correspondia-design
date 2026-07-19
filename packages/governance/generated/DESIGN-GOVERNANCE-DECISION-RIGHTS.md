# Design Governance Decision Rights

Version: 0.1.0  
Status: active  
Owner: Correspondia Design Program  

| change | reviewers | release | migration | certification |
| --- | --- | --- | --- | --- |
| Editorial change | role.design-system-steward | patch | false | none unless governance text changes certification policy |
| Non-breaking visual refinement | role.design-system-steward, role.brand-steward | patch | false | review affected certified experiences |
| Additive change | role.design-system-steward, affected steward | minor | false | new target not certified until reviewed |
| Behavioral change | role.component-steward, role.accessibility-steward | minor | when behavior affects stable consumers | may require renewal for affected experiences |
| Semantic change | role.design-system-owner, role.architecture-reviewer, role.brand-steward | minor-or-major | true | requires certification impact review |
| Accessibility change | role.accessibility-steward, affected steward | patch-or-minor | when consumer action required | can suspend affected targets if regression is serious |
| Breaking change | role.design-system-owner, role.architecture-reviewer, role.accessibility-steward | major | true | invalidates affected certifications until upgraded |
| Emergency correction | role.design-system-owner, relevant steward | emergency-patch | as needed | may suspend affected certifications immediately |
