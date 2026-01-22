import { Test, TestingModule } from '@nestjs/testing';
import { WfmcampaignService } from './wfmcampaign.service';

describe('WfmcampaignService', () => {
  let service: WfmcampaignService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WfmcampaignService],
    }).compile();

    service = module.get<WfmcampaignService>(WfmcampaignService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
