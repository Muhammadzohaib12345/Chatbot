## ChatBOt APIS

# authRoute
- POST /signup - Done
- POST /login - Done
- POST /logout - Done

# conversationRoutes
- POST /conversations - Done
- GET /conversations - Done
- GET /conversations/:id (To GET One Conversation)
- PATCH /conversations/:id (To RENAME Conversation)
- DELETE /conversations/:id (To DELETE Conversation)


# messageRoutes
- POST /messages/:conversationId (To SEND a message)
- GET /messages/:conversationId (To GET conversation messages)
- DELETE /messages/:messageId (To DELETE a message)
- PATCH /messages/:messageId (To EDIT a message)
- DELETE /messages/:conversationId/all (To CLEAR chat history)


## V2
- PATCH /conversations/:id/archive (To ARCHIVE a conversation)
- PATCH /conversations/:id/unarchive (To UNARCHIVE a conversation)