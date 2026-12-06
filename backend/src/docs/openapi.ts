export const openapiDocument = {
  openapi: "3.0.3",
  info: {
    title: "Portfolio API",
    version: "1.0.0",
    description: "Proste API jednego administratora.",
  },
  servers: [{ url: "/", description: "Aktualny serwer API" }],
  tags: [
    { name: "Contact", description: "Formularz kontaktowy" },
    { name: "Auth", description: "Logowanie administratora" },
    { name: "Blog", description: "Wpisy bloga" },
    { name: "Projects", description: "Projekty portfolio" },
  ],
  paths: {
    "/api/contact": {
      post: {
        tags: ["Contact"],
        summary: "Wysyła wiadomość z formularza kontaktowego",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ContactMessage" },
            },
          },
        },
        responses: {
          "202": { description: "Wiadomość przyjęta do wysłania" },
          "400": { description: "Nieprawidłowe dane formularza" },
          "429": {
            description: "Przekroczono limit wysyłek",
            headers: {
              "Retry-After": {
                description: "Liczba sekund do ponownej możliwości wysłania wiadomości",
                schema: { type: "integer", minimum: 1 },
              },
            },
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["code", "message", "retryAfterSeconds"],
                  properties: {
                    code: { type: "string", example: "CONTACT_RATE_LIMITED" },
                    message: { type: "string" },
                    retryAfterSeconds: { type: "integer", minimum: 1 },
                  },
                },
              },
            },
          },
          "503": { description: "Wysyłka poczty jest chwilowo niedostępna" },
        },
      },
    },
    "/health": {
      get: {
        summary: "Status API",
        responses: {
          "200": {
            description: "API działa",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["status"],
                  properties: { status: { type: "string", example: "ok" } },
                },
              },
            },
          },
        },
      },
    },
    "/api/auth/login": {
      post: {
        tags: ["Auth"],
        summary: "Logowanie administratora",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/LoginRequest" },
            },
          },
        },
        responses: {
          "200": { description: "Tokeny" },
          "401": { description: "Nieprawidłowe dane" },
        },
      },
    },
    "/api/auth/logout": {
      post: {
        tags: ["Auth"],
        summary: "Wylogowanie",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/RefreshTokenRequest" },
            },
          },
        },
        responses: { "204": { description: "Wylogowano" } },
      },
    },
    "/api/auth/refresh": {
      post: {
        tags: ["Auth"],
        summary: "Odświeża token dostępu",
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/RefreshTokenRequest" },
            },
          },
        },
        responses: {
          "200": { description: "Nowa para tokenów" },
          "401": { description: "Nieprawidłowy refresh token" },
        },
      },
    },
    "/api/blog": {
      get: {
        tags: ["Blog"],
        summary: "Pobiera wszystkie opublikowane wpisy",
        responses: { "200": { description: "Lista wpisów" } },
      },
      post: {
        tags: ["Blog"],
        summary: "Dodaje wpis — wymaga JWT",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/BlogInput" },
            },
          },
        },
        responses: {
          "201": { description: "Dodano" },
          "401": { description: "Brak autoryzacji" },
        },
      },
    },
    "/api/blog/{id}": {
      get: {
        tags: ["Blog"],
        summary: "Pobiera szczegóły wpisu",
        parameters: [{ $ref: "#/components/parameters/Id" }],
        responses: {
          "200": { description: "Wpis" },
          "404": { description: "Nie znaleziono" },
        },
      },
    },
    "/api/projects": {
      get: {
        tags: ["Projects"],
        summary: "Pobiera wszystkie opublikowane projekty",
        responses: { "200": { description: "Lista projektów" } },
      },
      post: {
        tags: ["Projects"],
        summary: "Dodaje projekt — wymaga JWT",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: { $ref: "#/components/schemas/ProjectInput" },
            },
          },
        },
        responses: {
          "201": { description: "Dodano" },
          "401": { description: "Brak autoryzacji" },
        },
      },
    },
    "/api/projects/{id}": {
      get: {
        tags: ["Projects"],
        summary: "Pobiera szczegóły projektu",
        parameters: [{ $ref: "#/components/parameters/Id" }],
        responses: {
          "200": { description: "Projekt" },
          "404": { description: "Nie znaleziono" },
        },
      },
    },
  },
  components: {
    securitySchemes: {
      bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" },
    },
    parameters: {
      Id: {
        name: "id",
        in: "path",
        required: true,
        schema: { type: "integer", minimum: 1 },
      },
    },
    schemas: {
      ContactMessage: {
        type: "object",
        required: ["name", "email", "message"],
        properties: {
          name: { type: "string", maxLength: 120 },
          email: { type: "string", format: "email", maxLength: 254 },
          message: { type: "string", minLength: 1, maxLength: 5000 },
          website: { type: "string", maxLength: 0, description: "Pole antyspamowe, powinno pozostać puste" },
        },
      },
      LoginRequest: {
        type: "object",
        required: ["userNameOrEmail", "password"],
        properties: {
          userNameOrEmail: { type: "string" },
          password: { type: "string", format: "password" },
        },
      },
      RefreshTokenRequest: {
        type: "object",
        required: ["refreshToken"],
        properties: { refreshToken: { type: "string" } },
      },
      BlogInput: {
        type: "object",
        required: [
          "title",
          "slug",
          "excerpt",
          "contentMarkdown",
          "imageUrl",
          "category",
        ],
        properties: {
          title: { type: "string" },
          slug: { type: "string" },
          excerpt: { type: "string" },
          contentMarkdown: { type: "string" },
          imageUrl: { type: "string" },
          category: { type: "string" },
          tags: { type: "array", items: { type: "string" } },
          isPublished: { type: "boolean" },
        },
      },
      ProjectInput: {
        type: "object",
        required: [
          "title",
          "slug",
          "summary",
          "description",
          "imageUrl",
          "category",
          "color",
          "publishedLabel",
        ],
        properties: {
          title: { type: "string" },
          slug: { type: "string" },
          summary: { type: "string" },
          description: { type: "string" },
          imageUrl: { type: "string" },
          category: { type: "string" },
          color: { type: "string" },
          publishedLabel: { type: "string" },
          tags: { type: "array", items: { type: "string" } },
          isPublished: { type: "boolean" },
        },
      },
    },
  },
} as const;
