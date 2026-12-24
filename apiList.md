# Chatbot APIs

## MVP

### Auth
- POST /signup - Done
- POST /login - Done
- POST /logout - Done

### Profile
- GET /profile - Done
- PATCH /profile/edit - Done

### Conversations
- POST /conversations - Done
- GET /conversations?search= (list and search by title) - Done
- DELETE /conversations/:id - Done

### Messages
- POST /messages/:conversationId (send message, get AI reply) - Done
- GET /messages/:conversationId - Done

## V2 (not in MVP)
- GET /conversations/:id
- PATCH /conversations/:id (rename)
- PATCH /conversations/:id/archive
- PATCH /conversations/:id/unarchive
- PATCH /messages/:messageId (edit)
- DELETE /messages/:messageId
- DELETE /messages/:conversationId/all (clear history)