import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-location.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {}
