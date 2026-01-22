import { Test, TestingModule } from '@nestjs/testing';
import { WfmpdfController } from './wfmpdf.controller';

describe('WfmpdfController', () => {
  let controller: WfmpdfController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WfmpdfController],
    }).compile();

    controller = module.get<WfmpdfController>(WfmpdfController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
