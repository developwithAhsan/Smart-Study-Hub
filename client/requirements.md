## Packages
framer-motion | Page transitions and animations
lucide-react | Icons
clsx | Utility for conditional classes
tailwind-merge | Utility for merging tailwind classes
date-fns | Date formatting
react-dropzone | File upload drag and drop

## Notes
Authentication is handled via Replit Auth (Passport + OIDC).
Login URL: /api/login
Logout URL: /api/logout
User data: useAuth hook from @/hooks/use-auth

PDF Uploads:
POST /api/documents (multipart/form-data)
Field name: 'file'
Title is derived from filename if not provided.

AI Chat:
Uses Replit AI Integrations (OpenAI) on backend.
Chat interface should allow selecting a document context.
