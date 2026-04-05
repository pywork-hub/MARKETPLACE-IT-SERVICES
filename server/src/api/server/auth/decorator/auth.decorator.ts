import { UseGuards, applyDecorators } from '@nestjs/common'
import { AuthOptionalGuard } from '../guard/auth-optional.guard'
import { AuthGuard } from '../guard/auth.guard'

export const Auth = () => applyDecorators(UseGuards(AuthGuard))
export const AuthOptional = () => applyDecorators(UseGuards(AuthOptionalGuard))
