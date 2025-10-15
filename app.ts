export function generateCloneCode(project: string): string {
  const base = project.toLowerCase();

  const templates: { [key: string]: string } = {
    "calculator": "<html><body><h1>Calculator Clone</h1><script>// JS calculator logic</script></body></html>",
    "chatgpt": "<html><body><h1>ChatGPT Clone</h1><script>// Chatbot logic</script></body></html>",
    "netflix": "<html><body><h1>Netflix Clone</h1><style>/* Movie grid */</style></body></html>"
  };

  if (templates[base]) return templates[base];
  
  return `
  <!-- ${project} Clone Template -->
  <html>
  <head>
    <title>${project} Clone</title>
    <style>
      body { font-family: Arial; text-align: center; margin-top: 50px; }
    </style>
  </head>
  <body>
    <h1>${project} Clone</h1>
    <p>This is a generated clone code structure.</p>
  </body>
  </html>`;
}
