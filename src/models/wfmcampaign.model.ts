import { PrimaryGeneratedColumn, Column, Entity } from "typeorm";

@Entity('wfmcampaign')
export class WFMCampaign{
    @PrimaryGeneratedColumn()
    JSON: string
}