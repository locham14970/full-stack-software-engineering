# Core System Design

## 1. User Stories

1. As a visitor, I want to view available communities so that I can discover groups that interest me.
2. As a member, I want to search for communities by name so that I can find relevant groups easily.
3. As a member, I want to view community details so that I can understand each community before joining.
4. As a member, I want to join a community so that I can participate in its activities.
5. As a member, I want to create posts so that I can share information and ideas with other members.
6. As a member, I want to comment on posts so that I can take part in discussions.
7. As an administrator, I want to create and manage communities so that the platform remains organized.
8. As an administrator, I want to moderate posts and comments so that community discussions remain appropriate.

## 2. Roles

### Member

A registered platform user who can:
- Browse and search communities.
- View community details.
- Join communities.
- Create posts and comments.
- Participate in community discussions.

### Administrator

A user responsible for managing the platform who can:
- Create, update, and manage communities.
- Manage users and memberships.
- Moderate posts and comments.
- Maintain the quality and organization of the platform.

## 3. Entities

### 3.1 User

Represents a person registered on the platform.

Fields:
- id: number
- fullName: string
- email: string
- passwordHash: string
- role: Member or Administrator
- createdAt: Date

### 3.2 Community

Represents a group created around a shared interest.

Fields:
- id: number
- name: string
- description: string
- type: string
- createdAt: Date

### 3.3 Membership

Represents a user's membership in a community.

Fields:
- id: number
- userId: number
- communityId: number
- joinedAt: Date
- status: string

### 3.4 Post

Represents content shared within a community.

Fields:
- id: number
- communityId: number
- authorId: number
- title: string
- content: string
- createdAt: Date

### 3.5 Comment

Represents a response to a post.

Fields:
- id: number
- postId: number
- authorId: number
- content: string
- createdAt: Date

## 4. API

The API uses the `/api` global prefix.

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/communities | Retrieve all communities |
| GET | /api/communities?search=name | Search communities by name |
| GET | /api/communities/:id | Retrieve one community by ID |
| POST | /api/communities | Create a new community |
| PATCH | /api/communities/:id | Update a community |
| DELETE | /api/communities/:id | Delete a community |

### API Notes

- The Communities API stores records in an in-memory array for this assignment.
- Community IDs are generated automatically.
- The search parameter matches community names without case sensitivity.
- A request for a community that does not exist returns HTTP 404 Not Found.
- In-memory records are cleared when the server restarts.
- The storage implementation can later be replaced with MongoDB without changing the controller.
- User, Membership, Post, and Comment are included in the core design but are not implemented in this week's Communities module.
