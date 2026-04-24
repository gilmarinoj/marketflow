import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource } from 'typeorm';
import { fakerES as faker } from '@faker-js/faker';
import * as bcrypt from 'bcrypt';

import { UserEntity } from '../../users/entities/user.entity';
import { CategoryEntity } from '../../categories/entities/category.entity';
import { SupplierEntity } from '../../suppliers/entities/supplier.entity';
import { ProductEntity } from '../../products/entities/product.entity';
import { CustomerEntity } from '../../customers/entities/customer.entity';
import { EmployeeEntity } from '../../employees/entities/employee.entity';
import { ShipperEntity } from '../../shippers/entities/shipper.entity';
import { WarehouseEntity } from '../../warehouses/entities/warehouse.entity';
import { PaymentMethodEntity } from '../../payment-methods/entities/payment-method.entity';
import { DiscountEntity } from '../../discounts/entities/discount.entity';
import { OrderEntity } from '../../orders/entities/order.entity';
import { StockEntity } from '../../stocks/entities/stock.entity';
import { OrderDetailEntity } from '../../order-details/entities/order-detail.entity';
import { PurchaseEntity } from '../../purchases/entities/purchase.entity';
import { DeliveryEntity } from '../../deliveries/entities/delivery.entity';
import { DeliveryOrderEntity } from '../../delivery-orders/entities/delivery-order.entity';
import { DiscountProductEntity } from '../../discount-products/entities/discount-product.entity';
import { UserGender } from '../../common/enums/user-gender.enum';
import { UserRole } from '../../common/enums/user-role.enum';
import { PurchaseStatus } from '../../common/enums/purchase-status.enum';

@Injectable()
export class SeedsService {
  private readonly logger = new Logger(SeedsService.name);

  constructor(
    private readonly dataSource: DataSource,
    @InjectRepository(UserEntity) private readonly userRepository: Repository<UserEntity>,
    @InjectRepository(CategoryEntity) private readonly categoryRepository: Repository<CategoryEntity>,
    @InjectRepository(SupplierEntity) private readonly supplierRepository: Repository<SupplierEntity>,
    @InjectRepository(ProductEntity) private readonly productRepository: Repository<ProductEntity>,
    @InjectRepository(CustomerEntity) private readonly customerRepository: Repository<CustomerEntity>,
    @InjectRepository(EmployeeEntity) private readonly employeeRepository: Repository<EmployeeEntity>,
    @InjectRepository(ShipperEntity) private readonly shipperRepository: Repository<ShipperEntity>,
    @InjectRepository(WarehouseEntity) private readonly warehouseRepository: Repository<WarehouseEntity>,
    @InjectRepository(PaymentMethodEntity) private readonly paymentMethodRepository: Repository<PaymentMethodEntity>,
    @InjectRepository(DiscountEntity) private readonly discountRepository: Repository<DiscountEntity>,
    @InjectRepository(OrderEntity) private readonly orderRepository: Repository<OrderEntity>,
    @InjectRepository(StockEntity) private readonly stockRepository: Repository<StockEntity>,
    @InjectRepository(OrderDetailEntity) private readonly orderDetailRepository: Repository<OrderDetailEntity>,
    @InjectRepository(PurchaseEntity) private readonly purchaseRepository: Repository<PurchaseEntity>,
    @InjectRepository(DeliveryEntity) private readonly deliveryRepository: Repository<DeliveryEntity>,
    @InjectRepository(DeliveryOrderEntity) private readonly deliveryOrderRepository: Repository<DeliveryOrderEntity>,
    @InjectRepository(DiscountProductEntity) private readonly discountProductRepository: Repository<DiscountProductEntity>,
  ) {}

  async runSeeds() {
    this.logger.log('Starting seeding process...');
    
    try {
      // Step 1: Independents
      const users = await this.seedUsers(10);
      const categories = await this.seedCategories(5);
      const suppliers = await this.seedSuppliers(5);
      const customers = await this.seedCustomers(15);
      const employees = await this.seedEmployees(5);
      const shippers = await this.seedShippers(3);
      const warehouses = await this.seedWarehouses(2);
      const paymentMethods = await this.seedPaymentMethods(4);
      const discounts = await this.seedDiscounts(5);

      // Step 2: Level 1 Dependencies
      const products = await this.seedProducts(20, categories, suppliers);
      const orders = await this.seedOrders(30, customers, employees, paymentMethods, shippers);
      const purchases = await this.seedPurchases(20, customers, paymentMethods);
      const deliveries = await this.seedDeliveries(10, shippers);
      const discountProducts = await this.seedDiscountProducts(10, discounts, products);
      const stocks = await this.seedStocks(20, products, warehouses);

      // Step 3: Level 2 Dependencies
      const orderDetails = await this.seedOrderDetails(60, orders, products);
      const deliveryOrders = await this.seedDeliveryOrders(20, orders, deliveries);

      this.logger.log('Seeding process finished successfully!');
    } catch (error) {
      this.logger.error('Error during seeding:', error.message);
      throw error;
    }
  }

  // --- SEEDING METHODS ---

  private async seedUsers(count: number) {
    this.logger.log(`Seeding ${count} users...`);
    const users: UserEntity[] = [];
    const hashedPassword = await bcrypt.hash('Admin123!', 10);
    
    for (let i = 0; i < count; i++) {
        const user = this.userRepository.create({
            name: faker.person.fullName(),
            email: faker.internet.email(),
            password: hashedPassword,
            gender: faker.helpers.arrayElement(Object.values(UserGender)),
            role: i === 0 ? UserRole.ADMIN : UserRole.USER,
        });
        users.push(await this.userRepository.save(user));
    }
    return users;
  }

  private async seedCategories(count: number) {
    this.logger.log(`Seeding ${count} categories...`);
    const categories: CategoryEntity[] = [];
    for (let i = 0; i < count; i++) {
        const category = this.categoryRepository.create({
            name: faker.commerce.department(),
            description: faker.commerce.productDescription(),
        });
        categories.push(await this.categoryRepository.save(category));
    }
    return categories;
  }

  private async seedSuppliers(count: number) {
    this.logger.log(`Seeding ${count} suppliers...`);
    const suppliers: SupplierEntity[] = [];
    for (let i = 0; i < count; i++) {
        const supplier = this.supplierRepository.create({
            name: faker.company.name(),
            phone: faker.phone.number(),
            email: faker.internet.email(),
            address: faker.location.streetAddress(),
        });
        suppliers.push(await this.supplierRepository.save(supplier));
    }
    return suppliers;
  }

  private async seedCustomers(count: number) {
    this.logger.log(`Seeding ${count} customers...`);
    const customers: CustomerEntity[] = [];
    for (let i = 0; i < count; i++) {
        const customer = this.customerRepository.create({
            name: faker.person.fullName(),
            contact: faker.phone.number(),
            address: faker.location.streetAddress(),
            city: faker.location.city(),
            postalCode: parseInt(faker.location.zipCode('#####')),
            country: faker.location.country(),
        });
        customers.push(await this.customerRepository.save(customer));
    }
    return customers;
  }

  private async seedEmployees(count: number) {
    this.logger.log(`Seeding ${count} employees...`);
    const employees: EmployeeEntity[] = [];
    for (let i = 0; i < count; i++) {
        const employee = this.employeeRepository.create({
            name: faker.person.fullName(),
            birthDate: faker.date.birthdate(),
            city: faker.location.city(),
            phone: faker.phone.number(),
            email: faker.internet.email(),
            note: faker.lorem.sentence().substring(0, 100),
        });
        employees.push(await this.employeeRepository.save(employee));
    }
    return employees;
  }

  private async seedShippers(count: number) {
    this.logger.log(`Seeding ${count} shippers...`);
    const shippers: ShipperEntity[] = [];
    for (let i = 0; i < count; i++) {
        const shipper = this.shipperRepository.create({
            name: faker.company.name(),
            phone: faker.phone.number(),
        });
        shippers.push(await this.shipperRepository.save(shipper));
    }
    return shippers;
  }

  private async seedWarehouses(count: number) {
    this.logger.log(`Seeding ${count} warehouses...`);
    const warehouses: WarehouseEntity[] = [];
    for (let i = 0; i < count; i++) {
        const warehouse = this.warehouseRepository.create({
            description: faker.company.name() + ' Warehouse',
        });
        warehouses.push(await this.warehouseRepository.save(warehouse));
    }
    return warehouses;
  }

  private async seedPaymentMethods(count: number) {
    this.logger.log(`Seeding ${count} payment methods...`);
    const methods: PaymentMethodEntity[] = [];
    const types = ['Efectivo', 'Tarjeta de Crédito', 'Tarjeta de Débito', 'Transferencia', 'PayPal'];
    for (let i = 0; i < count; i++) {
        const method = this.paymentMethodRepository.create({
            paymentMethod: faker.helpers.arrayElement(types) + ' ' + (i + 1),
        });
        methods.push(await this.paymentMethodRepository.save(method));
    }
    return methods;
  }

  private async seedDiscounts(count: number) {
    this.logger.log(`Seeding ${count} discounts...`);
    const discounts: DiscountEntity[] = [];
    for (let i = 0; i < count; i++) {
        const discount = this.discountRepository.create({
            name: faker.commerce.productAdjective() + ' Promo',
            description: faker.lorem.sentence(),
            percentage: faker.number.int({ min: 5, max: 50 }),
            amount: faker.number.int({ min: 10, max: 100 }),
            startDate: faker.date.recent(),
            endDate: faker.date.future(),
        });
        discounts.push(await this.discountRepository.save(discount));
    }
    return discounts;
  }

  private async seedProducts(count: number, categories: CategoryEntity[], suppliers: SupplierEntity[]) {
    this.logger.log(`Seeding ${count} products...`);
    const products: ProductEntity[] = [];
    for (let i = 0; i < count; i++) {
        const product = this.productRepository.create({
            name: faker.commerce.productName(),
            description: faker.commerce.productDescription(),
            price: parseFloat(faker.commerce.price()),
            unit: faker.number.int({ min: 1, max: 100 }),
            category: faker.helpers.arrayElement(categories),
            supplier: faker.helpers.arrayElement(suppliers),
        });
        products.push(await this.productRepository.save(product));
    }
    return products;
  }

  private async seedOrders(count: number, customers: CustomerEntity[], employees: EmployeeEntity[], paymentMethods: PaymentMethodEntity[], shippers: ShipperEntity[]) {
    this.logger.log(`Seeding ${count} orders...`);
    const orders: OrderEntity[] = [];
    for (let i = 0; i < count; i++) {
        const order = this.orderRepository.create({
            orderDate: faker.date.recent(),
            customer: faker.helpers.arrayElement(customers),
            employee: faker.helpers.arrayElement(employees),
            shipper: faker.helpers.arrayElement(shippers),
        });
        orders.push(await this.orderRepository.save(order));
    }
    return orders;
  }

  private async seedPurchases(count: number, customers: CustomerEntity[], paymentMethods: PaymentMethodEntity[]) {
    this.logger.log(`Seeding ${count} purchases...`);
    const purchases: PurchaseEntity[] = [];
    for (let i = 0; i < count; i++) {
        const purchase = this.purchaseRepository.create({
            status: PurchaseStatus.CREATED,
            customer: faker.helpers.arrayElement(customers),
            paymentMethod: faker.helpers.arrayElement(paymentMethods),
        });
        purchases.push(await this.purchaseRepository.save(purchase));
    }
    return purchases;
  }

  private async seedDeliveries(count: number, shippers: ShipperEntity[]) {
    this.logger.log(`Seeding ${count} deliveries...`);
    const deliveries: DeliveryEntity[] = [];
    for (let i = 0; i < count; i++) {
        const delivery = this.deliveryRepository.create({
            address: faker.location.streetAddress(),
            shoppingCost: parseFloat(faker.commerce.price({ min: 10, max: 100 })),
            shipper: faker.helpers.arrayElement(shippers),
        });
        deliveries.push(await this.deliveryRepository.save(delivery));
    }
    return deliveries;
  }

  private async seedDiscountProducts(count: number, discounts: DiscountEntity[], products: ProductEntity[]) {
    this.logger.log(`Seeding ${count} discount-products...`);
    const dps: DiscountProductEntity[] = [];
    for (let i = 0; i < count; i++) {
        const dp = this.discountProductRepository.create({
            discount: faker.helpers.arrayElement(discounts),
            product: faker.helpers.arrayElement(products),
        });
        dps.push(await this.discountProductRepository.save(dp));
    }
    return dps;
  }

  private async seedStocks(count: number, products: ProductEntity[], warehouses: WarehouseEntity[]) {
    this.logger.log(`Seeding ${count} stocks...`);
    const stocks: StockEntity[] = [];
    for (let i = 0; i < count; i++) {
        const stock = this.stockRepository.create({
            quantity: faker.number.int({ min: 0, max: 1000 }),
            product: faker.helpers.arrayElement(products),
            warehouse: faker.helpers.arrayElement(warehouses),
        });
        stocks.push(await this.stockRepository.save(stock));
    }
    return stocks;
  }

  private async seedOrderDetails(count: number, orders: OrderEntity[], products: ProductEntity[]) {
    this.logger.log(`Seeding ${count} order-details...`);
    const details: OrderDetailEntity[] = [];
    for (let i = 0; i < count; i++) {
        const detail = this.orderDetailRepository.create({
            quantity: faker.number.int({ min: 1, max: 10 }),
            order: faker.helpers.arrayElement(orders),
            product: faker.helpers.arrayElement(products),
        });
        details.push(await this.orderDetailRepository.save(detail));
    }
    return details;
  }

  private async seedDeliveryOrders(count: number, orders: OrderEntity[], deliveries: DeliveryEntity[]) {
    this.logger.log(`Seeding ${count} delivery-orders...`);
    const dos: DeliveryOrderEntity[] = [];
    for (let i = 0; i < count; i++) {
        const doEntity = this.deliveryOrderRepository.create({
            order: faker.helpers.arrayElement(orders),
            delivery: faker.helpers.arrayElement(deliveries),
        });
        dos.push(await this.deliveryOrderRepository.save(doEntity));
    }
    return dos;
  }
}
