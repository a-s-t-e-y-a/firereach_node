import { Controller, Post, Body } from '@nestjs/common';
import { TokenService } from './token.service';

@Controller('token')
export class TokenController {
  constructor(private readonly tokenService: TokenService) {}

  @Post('/validate')
  validate(@Body() body: { token: string }) {
    return this.tokenService.validateToken(body.token);
  }

  // Keep other methods for now
  @Post()
  create(@Body() createTokenDto: any) {
    return this.tokenService.create(createTokenDto);
  }

  // ... other methods
}
