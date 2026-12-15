import { IsOptional,  IsString } from "class-validator";
import { AppDataSource } from "src/database/data-source";
import { Repository } from "typeorm/repository/Repository.js";
import { AdventCalendar } from "src/entities/adventCalendar";


export class AdventCalendarSearchData {
  @IsOptional()
  @IsString()
  search?: string;
}


export class AdventCalendarRepository {

  private repository: Repository<AdventCalendar>;

  constructor() {
    this.repository = AppDataSource.getRepository(AdventCalendar);
  }

  async search(search: AdventCalendarSearchData): Promise<AdventCalendar[]> {
    const query = this.repository.createQueryBuilder('adventCalendar')
      .leftJoinAndSelect('adventCalendar.doors', 'door');

    if (search.search) {
      query.andWhere('adventCalendar.name LIKE :search', { search: `%${search.search}%` })
        .orWhere('adventCalendar.description LIKE :search', { search: `%${search.search}%` });
    }
    console.log('query.getSql():', query.getSql());
    return query.getMany();
  }


}