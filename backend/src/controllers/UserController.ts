import { JsonController, Get, Patch, Delete, Param, QueryParams, Params } from "routing-controllers";

import { AppDataSource } from "src/database/data-source";
import { User } from "src/entities/user";
import { UserRepository, UserSearchData, UserEditData } from "src/repositories/UserRepository";


@JsonController('/users')
export class UserController {

  private userRepository = new UserRepository();

  @Get()
  async search( @QueryParams() search: UserSearchData) {
    return this.userRepository.search(search);
  }

  @Get('/:id')
  async getUserById(@Param('id') id: number) {
    const user = await AppDataSource.getRepository(User).findOne({
      where: { id }
    });
    return user;
  }

  @Patch('/:id')
  async updateUser(@Params() params: UserEditData) {
    return this.userRepository.edit(params);
  }

  @Delete('/:id')
  async setUserToInactive(@Param('id') id: number) {
    return await this.userRepository.setUserToInactive(id);
  }
}
