import {
  IUserRepository,
  UserRepository,
} from "../repositories/user.repository";
import { User } from "../types/user.type";
import { CreateUserDTO, UpdateUserDTO } from "../dtos/user.dto";

const userRepository: IUserRepository = new UserRepository();

export class UserService {
  getAllUsers = () => {
    return userRepository.getAllUsers().map((user) => ({
      ...user,
      user: user.name,
    }));
  };

  getOneUser = (id: string) => {
    const user = userRepository.getOneUser(id);
    if (!user) throw new Error("User not found");
    return { ...user, user: user.name };
  };

  createUser = (dto: CreateUserDTO) => {

    if (userRepository.checkUserExistById(dto.id))
      throw new Error("User ID already exists");

    if (userRepository.checkUserExistByName(dto.username))
      throw new Error("Username already exists");

    if (userRepository.checkUserExistByEmail(dto.email))
      throw new Error("Email already exists");


    const newUser: User = {
      id: dto.id,
      username: dto.username,
      email: dto.email,
      name: dto.name,
      age: dto.age,
    };

    return userRepository.createUser(newUser);
  };

  updateUser = (id: string, dto: UpdateUserDTO) => {
    const existing = userRepository.getOneUser(id);
    if (!existing) throw new Error("User not found");

    if (
      userRepository.checkUserExistByName(dto.username) &&
      existing.username !== dto.username
    ) {
      throw new Error("Username already exists");
    }

    if (
      userRepository.checkUserExistByEmail(dto.email) &&
      existing.email !== dto.email
    ) {
      throw new Error("Email already exists");
    }

    const updatedUser: User = {
      id: id,
      username: dto.username,
      email: dto.email,
      name: dto.name,
      age: dto.age ?? existing.age,
    };

    return userRepository.updateUser(updatedUser);
  };

  deleteUser = (id: string) => {
    const exist = userRepository.checkUserExistById(id);
    if (!exist) throw new Error("User not found");
    userRepository.deleteUser(id);
  };
}
