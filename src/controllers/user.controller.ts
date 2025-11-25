import { Request, Response } from "express";
import { CreateUserDTO, UpdateUserDTO } from "../dtos/user.dto";
import { UserService } from "../services/user.service";

const userService = new UserService();

export class UserController {
  createUser = (req: Request, res: Response) => {
    try {
      const validation = CreateUserDTO.safeParse(req.body);

      if (!validation.success) {
        return res.status(400).json({ errors: validation.error });
      }

      const response = userService.createUser(validation.data);

      return res.status(201).json(response);
    } catch (error: any) {
      return res.status(500).json({ errors: error.message });
    }
  };

  getAllUser = (req: Request, res: Response) => {
    try {
      const response = userService.getAllUsers();
      return res.status(200).json(response);
    } catch (error: any) {
      return res.status(500).json({ errors: error.message });
    }
  };

  getUserById = (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const response = userService.getOneUser(id);
      return res.json(response);
    } catch (error: any) {
      return res.status(404).json({ errors: error.message });
    }
  };

  updateUser = (req: Request, res: Response) => {
    try {
      const validation = UpdateUserDTO.safeParse(req.body);

      if (!validation.success) {
        return res.status(400).json({ errors: validation.error });
      }

      const { id } = req.params;

      const response = userService.updateUser(id, validation.data);

      return res.json(response);
    } catch (error: any) {
      return res.status(500).json({ errors: error.message });
    }
  };

  deleteUser = (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      userService.deleteUser(id);
      return res.status(204).send();
    } catch (error: any) {
      return res.status(404).json({ errors: error.message });
    }
  };
}
