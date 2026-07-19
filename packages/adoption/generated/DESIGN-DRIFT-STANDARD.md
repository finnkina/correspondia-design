# Design Drift Standard

Version: 0.1.0  
Status: active  
Owner: Correspondia Design Program  

| id | pattern | severity |
| --- | --- | --- |
| drift.raw-color | #[0-9a-fA-F]{3,8}|rgba\( | high |
| drift.local-font | font-family|fontFamily|Inter | medium |
| drift.custom-shadow | box-shadow|shadow- | medium |
| drift.local-svg | <svg|\.svg | medium |
| drift.local-template | template | low |

Drift detection rejects new ungoverned visual values in active runtime surfaces unless the repository manifest records an approved exception and migration owner.
