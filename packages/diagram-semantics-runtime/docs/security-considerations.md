# Security Considerations

The runtime treats repository content as potentially malformed.

Controls:

- JSON manifests only;
- no executable manifest format;
- explicit path inputs;
- raw styling rejected;
- SVG scripts rejected;
- SVG doctypes and entity declarations rejected;
- no external references executed;
- deterministic output serialization.

Future parser additions must document parser configuration and threat boundaries.
