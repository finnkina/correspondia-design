# Design Adoption Architecture

Version: 0.1.0  
Status: active  
Owner: Correspondia Design Program  

DESIGN-0006 establishes cross-repository adoption as a governed consumption model. The design repository owns packages, validation, dashboards, release evidence, and conformance reporting. Consumer repositories own their own artifact instances and either consume canonical packages or carry explicit approved exceptions.

The adoption architecture separates canonical design ownership from consumer implementation. Product and web repositories consume runtime packages. Canon and organization repositories consume templates and governance. Placeholder docs/blog repositories hold approved exceptions until implementation begins.
