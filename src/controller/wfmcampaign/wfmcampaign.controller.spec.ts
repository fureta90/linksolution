import { Test, TestingModule } from '@nestjs/testing';
import { WfmcampaignController } from './wfmcampaign.controller';

describe('WfmcampaignController', () => {
  let controller: WfmcampaignController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WfmcampaignController],
    }).compile();

    controller = module.get<WfmcampaignController>(WfmcampaignController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
