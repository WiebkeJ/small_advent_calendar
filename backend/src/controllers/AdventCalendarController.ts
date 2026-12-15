import { JsonController, Get, QueryParams, } from "routing-controllers";

import { AdventCalendarRepository, AdventCalendarSearchData } from "src/repositories/AdventCalendarRepository";


@JsonController('/advent-calendars')
export class AdventCalendarController {

  private adventCalendarRepository = new AdventCalendarRepository();

  @Get()
  async search( @QueryParams() search: AdventCalendarSearchData) {
    return this.adventCalendarRepository.search(search);
  }

}
