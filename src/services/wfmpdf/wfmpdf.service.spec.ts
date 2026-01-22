import { Test, TestingModule } from '@nestjs/testing';
import { WfmPdfService } from './wfmpdf.service';

describe('WfmpdfService', () => {
  let service: WfmPdfService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WfmPdfService],
    }).compile();

    service = module.get<WfmPdfService>(WfmPdfService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
