import { User } from "../types/user.type";

// In-memory storage -
let users: any[] = [
  {
    id: "user1",
    username: "john_doe",
    email: "john@example.com",
    name: "John Doe",
    age: 30,
  },
  {
    id: "user2",
    username: "jane_smith",
    email: "jane@example.com",
    name: "Jane Smith",
    age: 25,
  },
];

export interface IUserRepository {
  getAllUsers(): User[];
  getOneUser(id: string): User | undefined;
  createUser(user: User): User | undefined;
  updateUser(user: User): User | undefined;
  deleteUser(id: string): void;
  checkUserExistById(id: string): User;
  checkUserExistByEmail(email: string): User;
  checkUserExistByName(name: string): User;
}

export class UserRepository implements IUserRepository {
  checkUserExistById(id: string): User {
    return users.find((u) => u.id === id);
  }
  checkUserExistByEmail(email: string): User {
    return users.find((u) => u.email === email);
  }
  checkUserExistByName(name: string): User {
    return users.find((u) => u.name === name);
  }

  getAllUsers(): User[] {
    return users;
  }
  getOneUser(id: string): User | undefined {
    return users.find((user) => user.id === id);
  }
  createUser(user: User): User | undefined {
    users.push(user);
    return user;
  }
  updateUser(user: User): User | undefined {
    const userIndex = users.findIndex((u) => u.id === user.id);
    users[userIndex] = user;
    return user;
  }
  deleteUser(id: string): void {
    const userIndex = users.findIndex((u) => u.id === id);
    users.splice(userIndex, 1);
  }
}
