# Frontend API Contract

This document outlines the API endpoints, payload structures, and expected responses for the Neighbourhood API.

## Base URL
All API requests should be prefixed with the server URL and `/api`, e.g., `http://localhost:3000/api`.

## Authentication
Authentication is handled via cookies (`auth_token`). For endpoints that require authentication, ensure your frontend is configured to send credentials (e.g., `withCredentials: true` in Axios or `credentials: 'include'` in Fetch). The API also returns a token in the response on successful login/signup, in case you need to manage it manually.

---

## TypeScript Definitions

```typescript
// types.ts

export interface User {
  id: string;
  email: string;
  name: string;
  photo_url?: string | null;
  dob?: string | null; // ISO Date String
  phone_number?: string | null;
  bio?: string | null;
  location?: string | null;
  created_at: string;
  updated_at?: string | null;
}

export type RelationshipStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'BLOCKED';

export interface Relationship {
  id: string;
  requester_id: string;
  addressee_id: string;
  type: string; // e.g., "FATHER-SON", "FRIEND", "MOTHER-SON"
  status: RelationshipStatus;
  created_at: string;
  updated_at: string;
}
```

---

## Endpoints

### 1. Authentication (`/api/auth`)

#### Sign Up
- **URL:** `/api/auth/signup`
- **Method:** `POST`
- **Auth Required:** No
- **Request Body:**
  ```json
  {
    "name": "John Doe",
    "email": "john@example.com",
    "password": "securepassword123"
  }
  ```
- **Success Response:** `201 Created`
  ```json
  {
    "user": {
      "id": "uuid-string",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "jwt-token-string"
  }
  ```
- **Error Responses:** `400 Bad Request` (Missing fields, Email in use), `500 Internal Server Error`

#### Log In
- **URL:** `/api/auth/login`
- **Method:** `POST`
- **Auth Required:** No
- **Request Body:**
  ```json
  {
    "email": "john@example.com",
    "password": "securepassword123"
  }
  ```
- **Success Response:** `200 OK`
  ```json
  {
    "user": {
      "id": "uuid-string",
      "name": "John Doe",
      "email": "john@example.com"
    },
    "token": "jwt-token-string"
  }
  ```
- **Error Responses:** `400 Bad Request` (Missing fields), `401 Unauthorized` (Invalid credentials), `500 Internal Server Error`

---

### 2. Users (`/api/users`)

#### Get Current User (Self)
- **URL:** `/api/users/me`
- **Method:** `GET`
- **Auth Required:** Yes
- **Success Response:** `200 OK` returns `User` object.
- **Error Responses:** `401 Unauthorized`, `404 Not Found`

#### Get User by ID
- **URL:** `/api/users/:id`
- **Method:** `GET`
- **Auth Required:** Yes
- **URL Params:** `id=[uuid]`
- **Success Response:** `200 OK` returns `User` object.
- **Error Responses:** `401 Unauthorized`, `404 Not Found`

#### Update User
- **URL:** `/api/users/:id`
- **Method:** `PUT`
- **Auth Required:** Yes
- **Request Body:** Partial `User` object (e.g., `name`, `bio`, `location`, `photo_url`, `phone_number`, `dob`)
- **Success Response:** `200 OK` returns updated `User` object.

#### Delete User
- **URL:** `/api/users/:id`
- **Method:** `DELETE`
- **Auth Required:** Yes
- **Success Response:** `204 No Content`

#### Search Users by Email
- **URL:** `/api/users/search?email=:email`
- **Method:** `GET`
- **Auth Required:** Yes
- **Query Params:** `email=[string]`
- **Success Response:** `200 OK` returns array of `User` objects matching the email search.

#### Get All Users
- **URL:** `/api/users`
- **Method:** `GET`
- **Auth Required:** Yes
- **Success Response:** `200 OK` returns array of all `User` objects.

---

### 3. Relationships (`/api/relationships`)

#### Create Relationship Request
- **URL:** `/api/relationships`
- **Method:** `POST`
- **Auth Required:** Yes
- **Request Body:**
  ```json
  {
    "requester_id": "uuid-string",
    "addressee_id": "uuid-string",
    "type": "FRIEND" 
  }
  ```
- **Success Response:** `201 Created` returns `Relationship` object.

#### Get User's Relationships
- **URL:** `/api/relationships/user/:userId`
- **Method:** `GET`
- **Auth Required:** Yes
- **URL Params:** `userId=[uuid]`
- **Success Response:** `200 OK` returns array of `Relationship` objects for the specified user.

#### Update Relationship Status
- **URL:** `/api/relationships/:id`
- **Method:** `PUT`
- **Auth Required:** Yes
- **URL Params:** `id=[uuid]`
- **Request Body:**
  ```json
  {
    "status": "ACCEPTED" // or "REJECTED", "BLOCKED"
  }
  ```
- **Success Response:** `200 OK` returns updated `Relationship` object.

#### Delete Relationship
- **URL:** `/api/relationships/:id`
- **Method:** `DELETE`
- **Auth Required:** Yes
- **URL Params:** `id=[uuid]`
- **Success Response:** `204 No Content`
