import { IsBoolean, IsNumber, IsOptional, IsPositive, IsString } from "class-validator";
import { User } from "src/entities/user";
import { AppDataSource } from "src/database/data-source";
import { Repository } from "typeorm/repository/Repository.js";

export class UserSearchData {

  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsOptional()
  @IsString()
  username?: string;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  id?: number;

  @IsOptional()
  @IsBoolean()
  active?: boolean = true;
}

export class UserEditData {

  @IsNumber()
  @IsPositive()
  id: number;

  @IsOptional()
  @IsString()
  firstName?: string;

  @IsOptional()
  @IsString()
  lastName?: string;

  @IsOptional()
  @IsString()
  username?: string;

}

export class UserRepository {

  private repository: Repository<User>;

  constructor() {
    this.repository = AppDataSource.getRepository(User);
  }

  async search(search: UserSearchData): Promise<User[]> {
    const query = this.repository.createQueryBuilder('user');

    if (search.firstName) {
      query.andWhere('user.firstName = :firstName', { firstName: search.firstName });
    }

    if (search.lastName) {
      query.andWhere('user.lastName = :lastName', { lastName: search.lastName });
    }

    if (search.username) {
      query.andWhere('user.username = :username', { username: search.username });
    }

    if (search.id) {
      query.andWhere('user.id = :id', { id: search.id });
    }

    if (search.active !== undefined) {
      query.andWhere('user.active = :active', { active: search.active });
    }

    return query.getMany();
  }

  async create(user: Partial<User>): Promise<User> {
    const newUser = this.repository.create(user);
    return this.repository.save(newUser);
  }

  async edit(editData: UserEditData): Promise<User | null> {
    const user = await this.repository.findOne({
      where: { id: editData.id }
    });

    if (!user) {
      return null;
    }

    if (editData.firstName) {
      user.firstName = editData.firstName;
    }

    if (editData.lastName) {
      user.lastName = editData.lastName;
    }

    if (editData.username) {
      user.username = editData.username;
    }

    return this.repository.save(user);
  }

  async setUserToInactive(id: number): Promise<User | null> {
    const user = await this.repository.findOne({
      where: { id }
    });

    if (!user) {
      return null;
    }

    user.active = false;

    return this.repository.save(user);
  }
}