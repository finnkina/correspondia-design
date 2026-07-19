# Formal Artifact Renderer Contract

Version: 0.1.0  
Status: active  
Owner: Correspondia Design Program  

| id | lifecycle | input | output | unsupported |
| --- | --- | --- | --- | --- |
| renderer.markdown-preview | active | formal artifact manifest plus Markdown content sections | Markdown preview,accessible text export | tagged PDF,native PPTX,native DOCX |
| renderer.html-preview | experimental | formal artifact manifest | static HTML preview | pagination exactness,office metadata inspection |
| renderer.pdf-contract | approved | validated manifest and template | screen PDF,print PDF | repository-native PDF generation until a deterministic renderer is selected |
| renderer.presentation-contract | approved | validated manifest and presentation template | widescreen presentation,accessible speaker-note export | repository-native PPTX generation until a deterministic renderer is selected |
