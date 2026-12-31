
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { HydratedDocument } from 'mongoose';

export type OrganizationDocument = HydratedDocument<Organization>;

export enum OrganizationType {
  GOVERNMENT = 'Government',
  SEMI_GOVERNMENT = 'Semi-government',
  PRIVATE = 'Private',
}

@Schema({ timestamps: true, collection: 'organizations' })
export class Organization {
  @Prop({ required: true, trim: true })
  organizationName!: string;

  @Prop({
    required: true,
    enum: OrganizationType,
  })
  organizationType!: OrganizationType;

  @Prop({ trim: true })
  registrationNumber?: string;

  @Prop({ required: true, trim: true })
  address!: string;

  @Prop({ required: true, trim: true })
  contactPerson!: string;

  @Prop({ required: true, trim: true })
  contactNumber!: string;
}

export const OrganizationSchema =
  SchemaFactory.createForClass(Organization);
