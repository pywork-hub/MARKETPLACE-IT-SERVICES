import { Module } from '@nestjs/common';
import { YookassaService } from './yookassa.service';
import { YookassaResolver } from './yookassa.resolver';

@Module({
  providers: [YookassaResolver, YookassaService],
})
export class YookassaModule {}
