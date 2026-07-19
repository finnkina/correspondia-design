# Design Change Classification Standard

Version: 0.1.0  
Status: active  
Owner: Correspondia Design Program  

| id | name | release | evidence |
| --- | --- | --- | --- |
| change.editorial | Editorial change | patch | diff, documentation preview |
| change.visual-refinement | Non-breaking visual refinement | patch | visual comparison, accessibility unchanged |
| change.additive | Additive change | minor | proposal, tests, registry entry, documentation |
| change.behavioral | Behavioral change | minor | interaction tests, accessibility evidence, consumer impact |
| change.semantic | Semantic change | minor-or-major | Design Decision Record, alternatives, semantic impact, migration plan |
| change.accessibility | Accessibility change | patch-or-minor | accessibility tests, manual review where needed |
| change.breaking | Breaking change | major | Design Decision Record, migration guide, compatibility matrix, consumer proof |
| change.emergency | Emergency correction | emergency-patch | incident evidence, risk assessment, rollback plan |
