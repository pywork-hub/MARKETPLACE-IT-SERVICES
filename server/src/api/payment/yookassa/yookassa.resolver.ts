import { Resolver } from '@nestjs/graphql';
import { YookassaService } from './yookassa.service';

@Resolver()
export class YookassaResolver {
  constructor(private readonly yookassaService: YookassaService) {}
}
