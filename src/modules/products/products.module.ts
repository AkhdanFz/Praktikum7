import { Module } from '@nestjs/common';
import { ProductsService } from './products.service';
import { ProductsController } from './products.controller';

@Module({
  controllers: [ProductsController],
  providers: [ProductsService],
  exports: [ProductsService], // WAJIB: agar service bisa dipakai modul lain (Orders)
})
export class ProductsModule {}
