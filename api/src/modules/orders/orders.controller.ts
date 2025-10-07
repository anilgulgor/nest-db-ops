import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiBearerAuth, ApiTags, ApiOperation } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { CreateOrderDto, UpdateOrderStatusDto } from './dto/order.dto';
import { QueryDto } from '../../common/dto/query.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { UserEntity } from '../users/entities/user.entity';

@ApiTags('orders')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new order' })
  async create(@Body() body: CreateOrderDto, @CurrentUser() user: UserEntity) {
    return await this.ordersService.createOrder(body, user);
  }

  @Get()
  @ApiOperation({ summary: 'List orders with filtering and pagination' })
  async list(@Query() query: QueryDto) {
    return await this.ordersService.findOrders(query);
  }

  @Get('analytics/monthly-revenue')
  @ApiOperation({ 
    summary: 'Get monthly revenue analytics (raw SQL)',
    description: 'Returns monthly revenue data using raw SQL aggregation'
  })
  @ApiPropertyOptional({ 
    name: 'from',
    description: 'Start date (YYYY-MM-DD format)',
    example: '2024-01-01'
  })
  @ApiPropertyOptional({ 
    name: 'to',
    description: 'End date (YYYY-MM-DD format)', 
    example: '2024-12-31'
  })
  async monthlyRevenue(@Query('from') from: string, @Query('to') to: string) {
    const fromDate = new Date(from);
    const toDate = new Date(to);
    return await this.ordersService.getMonthlyRevenue(fromDate, toDate);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get order by ID with items' })
  async get(@Param('id') id: string) {
    return await this.ordersService.findById(id);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update order status' })
  async updateStatus(
    @Param('id') id: string,
    @Body() body: UpdateOrderStatusDto,
  ) {
    return await this.ordersService.updateOrderStatus(id, body);
  }
}
