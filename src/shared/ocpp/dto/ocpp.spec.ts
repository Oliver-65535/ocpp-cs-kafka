/* =========================================================
 * OCPP 1.6 JSON – Unified DTO file (namespace style)
 * Fully aligned with official JSON Schema
 * ========================================================= */

import {
  IsArray,
  IsBoolean,
  IsDateString,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  ValidateNested,
} from "class-validator";
import { Type } from "class-transformer";

export namespace OCPP {
  /* =========================
   * COMMON ENUMS
   * ========================= */

  export enum RegistrationStatus {
    Accepted = "Accepted",
    Pending = "Pending",
    Rejected = "Rejected",
  }

  export enum AuthorizationStatus {
    Accepted = "Accepted",
    Blocked = "Blocked",
    Expired = "Expired",
    Invalid = "Invalid",
    ConcurrentTx = "ConcurrentTx",
  }

  export enum ChargePointStatus {
    Available = "Available",
    Preparing = "Preparing",
    Charging = "Charging",
    SuspendedEVSE = "SuspendedEVSE",
    SuspendedEV = "SuspendedEV",
    Finishing = "Finishing",
    Reserved = "Reserved",
    Unavailable = "Unavailable",
    Faulted = "Faulted",
  }

  export enum ChargePointErrorCode {
    NoError = "NoError",
    ConnectorLockFailure = "ConnectorLockFailure",
    EVCommunicationError = "EVCommunicationError",
    GroundFailure = "GroundFailure",
    HighTemperature = "HighTemperature",
    InternalError = "InternalError",
    LocalListConflict = "LocalListConflict",
    OtherError = "OtherError",
    OverCurrentFailure = "OverCurrentFailure",
    OverVoltage = "OverVoltage",
    PowerMeterFailure = "PowerMeterFailure",
    PowerSwitchFailure = "PowerSwitchFailure",
    ReaderFailure = "ReaderFailure",
    ResetFailure = "ResetFailure",
    UnderVoltage = "UnderVoltage",
    WeakSignal = "WeakSignal",
  }

  export enum RemoteStartStopStatus {
    Accepted = "Accepted",
    Rejected = "Rejected",
  }

  export enum ResetType {
    Hard = "Hard",
    Soft = "Soft",
  }

  export enum ResetStatus {
    Accepted = "Accepted",
    Rejected = "Rejected",
  }

  export enum StopTransactionReason {
    EmergencyStop = "EmergencyStop",
    EVDisconnected = "EVDisconnected",
    HardReset = "HardReset",
    Local = "Local",
    Other = "Other",
    PowerLoss = "PowerLoss",
    Reboot = "Reboot",
    Remote = "Remote",
    SoftReset = "SoftReset",
    UnlockCommand = "UnlockCommand",
    DeAuthorized = "DeAuthorized",
  }

  export enum ReadingContext {
    SamplePeriodic = "Sample.Periodic",
    SampleClock = "Sample.Clock",
    TransactionBegin = "Transaction.Begin",
    TransactionEnd = "Transaction.End",
    InterruptionBegin = "Interruption.Begin",
    InterruptionEnd = "Interruption.End",
    Trigger = "Trigger",
    Other = "Other",
  }

  export enum Measurand {
    EnergyActiveImportRegister = "Energy.Active.Import.Register",
    PowerActiveImport = "Power.Active.Import",
    Voltage = "Voltage",
    CurrentImport = "Current.Import",
  }

  export enum Phase {
    L1 = "L1",
    L2 = "L2",
    L3 = "L3",
    N = "N",
    L1N = "L1-N",
    L2N = "L2-N",
    L3N = "L3-N",
  }

  export enum Location {
    Cable = "Cable",
    EV = "EV",
    Inlet = "Inlet",
    Outlet = "Outlet",
    Body = "Body",
  }

  export enum ValueFormat {
    Raw = "Raw",
    SignedData = "SignedData",
  }

  export enum UnitOfMeasure {
    Wh = "Wh",
    kWh = "kWh",
    W = "W",
    kW = "kW",
    A = "A",
    V = "V",
    Celsius = "Celsius",
    Percent = "Percent",
  }

  export enum ChargingProfilePurposeType {
    ChargePointMaxProfile = "ChargePointMaxProfile",
    TxDefaultProfile = "TxDefaultProfile",
    TxProfile = "TxProfile",
  }

  export enum ChargingProfileKindType {
    Absolute = "Absolute",
    Recurring = "Recurring",
    Relative = "Relative",
  }

  export enum RecurrencyKindType {
    Daily = "Daily",
    Weekly = "Weekly",
  }

  export enum ChargingRateUnitType {
    W = "W",
    A = "A",
  }

  export enum ChargingProfileStatus {
    Accepted = "Accepted",
    Rejected = "Rejected",
    NotSupported = "NotSupported",
  }

  export enum ClearChargingProfileStatus {
    Accepted = "Accepted",
    Unknown = "Unknown",
  }

  /* =========================
   * COMMON DTOs
   * ========================= */

  export abstract class BaseRequestDto {}
  export abstract class BaseResponseDto {}

  export class IdTagInfoDto {
    @IsEnum(AuthorizationStatus)
    status: AuthorizationStatus;

    @IsOptional()
    @IsDateString()
    expiryDate?: string;

    @IsOptional()
    @IsString()
    parentIdTag?: string;
  }

  export class SampledValueDto {
    @IsString()
    value: string;

    @IsOptional()
    @IsEnum(ReadingContext)
    context?: ReadingContext;

    @IsOptional()
    @IsEnum(Measurand)
    measurand?: Measurand;

    @IsOptional()
    @IsEnum(Phase)
    phase?: Phase;

    @IsOptional()
    @IsEnum(Location)
    location?: Location;

    @IsOptional()
    @IsEnum(UnitOfMeasure)
    unit?: UnitOfMeasure;

    @IsOptional()
    @IsEnum(ValueFormat)
    format?: ValueFormat;
  }

  export class MeterValueDto {
    @IsDateString()
    timestamp: string;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => SampledValueDto)
    sampledValue: SampledValueDto[];
  }

  export class ChargingSchedulePeriodDto {
    @IsInt()
    startPeriod: number;

    @IsNumber()
    limit: number;

    @IsOptional()
    @IsInt()
    numberPhases?: number;
  }

  export class ChargingScheduleDto {
    @IsEnum(ChargingRateUnitType)
    chargingRateUnit: ChargingRateUnitType;

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => ChargingSchedulePeriodDto)
    chargingSchedulePeriod: ChargingSchedulePeriodDto[];

    @IsOptional()
    @IsInt()
    duration?: number;

    @IsOptional()
    @IsDateString()
    startSchedule?: string;

    @IsOptional()
    @IsNumber()
    minChargingRate?: number;
  }

  export class ChargingProfileDto {
    @IsInt()
    chargingProfileId: number;

    @IsInt()
    stackLevel: number;

    @IsEnum(ChargingProfilePurposeType)
    chargingProfilePurpose: ChargingProfilePurposeType;

    @IsEnum(ChargingProfileKindType)
    chargingProfileKind: ChargingProfileKindType;

    @IsOptional()
    @IsEnum(RecurrencyKindType)
    recurrencyKind?: RecurrencyKindType;

    @ValidateNested()
    @Type(() => ChargingScheduleDto)
    chargingSchedule: ChargingScheduleDto;

    @IsOptional()
    @IsInt()
    transactionId?: number;

    @IsOptional()
    @IsDateString()
    validFrom?: string;

    @IsOptional()
    @IsDateString()
    validTo?: string;
  }

  /* =========================
   * NAMESPACE: OCPP 1.6 ACTIONS
   * ========================= */

  export namespace Authorize {
    export class RequestDto extends BaseRequestDto {
      @IsString() idTag: string;
    }
    export class ResponseDto extends BaseResponseDto {
      @ValidateNested()
      @Type(() => IdTagInfoDto)
      idTagInfo: IdTagInfoDto;
    }
  }

  export namespace BootNotification {
    export class RequestDto extends BaseRequestDto {
      @IsString() chargePointVendor: string;
      @IsString() chargePointModel: string;
      @IsOptional() @IsString() chargePointSerialNumber?: string;
      @IsOptional() @IsString() chargeBoxSerialNumber?: string;
      @IsOptional() @IsString() firmwareVersion?: string;
      @IsOptional() @IsString() iccid?: string;
      @IsOptional() @IsString() imsi?: string;
      @IsOptional() @IsString() meterType?: string;
      @IsOptional() @IsString() meterSerialNumber?: string;
    }
    export class ResponseDto extends BaseResponseDto {
      @IsEnum(RegistrationStatus) status: RegistrationStatus;
      @IsDateString() currentTime: string;
      @IsInt() interval: number;
    }
  }

  export namespace Heartbeat {
    export class RequestDto extends BaseRequestDto {}
    export class ResponseDto extends BaseResponseDto {
      @IsDateString() currentTime: string;
    }
  }

  export namespace StatusNotification {
    export class RequestDto extends BaseRequestDto {
      @IsInt() connectorId: number;
      @IsEnum(ChargePointErrorCode) errorCode: ChargePointErrorCode;
      @IsEnum(ChargePointStatus) status: ChargePointStatus;
      @IsOptional() @IsDateString() timestamp?: string;
      @IsOptional() @IsString() info?: string;
      @IsOptional() @IsString() vendorId?: string;
      @IsOptional() @IsString() vendorErrorCode?: string;
    }
    export class ResponseDto extends BaseResponseDto {}
  }

  export namespace StartTransaction {
    export class RequestDto extends BaseRequestDto {
      @IsInt() connectorId: number;
      @IsString() idTag: string;
      @IsInt() meterStart: number;
      @IsDateString() timestamp: string;
      @IsOptional() @IsInt() reservationId?: number;
    }
    export class ResponseDto extends BaseResponseDto {
      @IsInt() transactionId: number;
      @ValidateNested()
      @Type(() => IdTagInfoDto)
      idTagInfo: IdTagInfoDto;
    }
  }

  export namespace StopTransaction {
    export class RequestDto extends BaseRequestDto {
      @IsInt() transactionId: number;
      @IsInt() meterStop: number;
      @IsDateString() timestamp: string;
      @IsOptional()
      @IsEnum(StopTransactionReason)
      reason?: StopTransactionReason;
      @IsOptional() @IsInt() transactionData?: number;
    }
    export class ResponseDto extends BaseResponseDto {
      @IsOptional()
      @ValidateNested()
      @Type(() => IdTagInfoDto)
      idTagInfo?: IdTagInfoDto;
    }
  }

  export namespace MeterValues {
    export class RequestDto extends BaseRequestDto {
      @IsInt() connectorId: number;
      @IsOptional() @IsInt() transactionId?: number;
      @IsArray()
      @ValidateNested({ each: true })
      @Type(() => MeterValueDto)
      meterValue: MeterValueDto[];
    }
    export class ResponseDto extends BaseResponseDto {}
  }

  export namespace RemoteStartTransaction {
    export class RequestDto extends BaseRequestDto {
      @IsString() idTag: string;
      @IsOptional() @IsInt() connectorId?: number;
      @IsOptional()
      @ValidateNested()
      @Type(() => ChargingProfileDto)
      chargingProfile?: ChargingProfileDto;
    }
    export class ResponseDto extends BaseResponseDto {
      @IsEnum(RemoteStartStopStatus) status: RemoteStartStopStatus;
    }
  }

  export namespace RemoteStopTransaction {
    export class RequestDto extends BaseRequestDto {
      @IsInt() transactionId: number;
    }
    export class ResponseDto extends BaseResponseDto {
      @IsEnum(RemoteStartStopStatus) status: RemoteStartStopStatus;
    }
  }

  export namespace Reset {
    export class RequestDto extends BaseRequestDto {
      @IsEnum(ResetType) type: ResetType;
    }
    export class ResponseDto extends BaseResponseDto {
      @IsEnum(ResetStatus) status: ResetStatus;
    }
  }

  export namespace ChangeAvailability {
    export class RequestDto extends BaseRequestDto {
      @IsInt() connectorId: number;
      @IsEnum(ChargePointStatus) type: ChargePointStatus;
    }
    export class ResponseDto extends BaseResponseDto {
      @IsEnum(RegistrationStatus) status: RegistrationStatus;
    }
  }

  export namespace ChangeConfiguration {
    export class RequestDto extends BaseRequestDto {
      @IsString() key: string;
      @IsString() value: string;
    }
    export class ResponseDto extends BaseResponseDto {
      @IsEnum(RegistrationStatus) status: RegistrationStatus;
    }
  }

  export namespace ClearCache {
    export class RequestDto extends BaseRequestDto {}
    export class ResponseDto extends BaseResponseDto {
      @IsEnum(RegistrationStatus) status: RegistrationStatus;
    }
  }

  export namespace GetConfiguration {
    export class RequestDto extends BaseRequestDto {
      @IsOptional() @IsArray() @IsString({ each: true }) key?: string[];
    }
    export class ConfigurationKeyDto {
      @IsString() key: string;
      @IsBoolean() readonly: boolean;
      @IsOptional() @IsString() value?: string;
    }
    export class ResponseDto extends BaseResponseDto {
      @IsArray()
      @ValidateNested({ each: true })
      @Type(() => ConfigurationKeyDto)
      configurationKey: ConfigurationKeyDto[];
      @IsOptional() @IsArray() @IsString({ each: true }) unknownKey?: string[];
    }
  }

  export namespace UnlockConnector {
    export class RequestDto extends BaseRequestDto {
      @IsInt() connectorId: number;
    }
    export class ResponseDto extends BaseResponseDto {
      @IsEnum(RegistrationStatus) status: RegistrationStatus;
    }
  }

  export namespace GetDiagnostics {
    export class RequestDto extends BaseRequestDto {
      @IsString() location: string;
      @IsOptional() @IsInt() retries?: number;
      @IsOptional() @IsInt() retryInterval?: number;
      @IsOptional() @IsDateString() startTime?: string;
      @IsOptional() @IsDateString() stopTime?: string;
    }
    export class ResponseDto extends BaseResponseDto {
      @IsOptional() @IsString() fileName?: string;
    }
  }

  export namespace DiagnosticsStatusNotification {
    export class RequestDto extends BaseRequestDto {
      @IsString() status: string;
    }
    export class ResponseDto extends BaseResponseDto {}
  }

  export namespace FirmwareStatusNotification {
    export class RequestDto extends BaseRequestDto {
      @IsString() status: string;
    }
    export class ResponseDto extends BaseResponseDto {}
  }

  export namespace UpdateFirmware {
    export class RequestDto extends BaseRequestDto {
      @IsString() location: string;
      @IsOptional() @IsInt() retries?: number;
      @IsOptional() @IsInt() retrieveDate?: number;
      @IsOptional() @IsString() sha256?: string;
    }
    export class ResponseDto extends BaseResponseDto {}
  }

  export namespace ReserveNow {
    export class RequestDto extends BaseRequestDto {
      @IsInt() connectorId: number;
      @IsDateString() expiryDate: string;
      @IsString() idTag: string;
      @IsOptional() @IsInt() parentIdTag?: string;
      @IsInt() reservationId: number;
    }
    export class ResponseDto extends BaseResponseDto {
      @IsEnum(RegistrationStatus) status: RegistrationStatus;
    }
  }

  export namespace CancelReservation {
    export class RequestDto extends BaseRequestDto {
      @IsInt() reservationId: number;
    }
    export class ResponseDto extends BaseResponseDto {
      @IsEnum(RegistrationStatus) status: RegistrationStatus;
    }
  }

  export namespace TriggerMessage {
    export class RequestDto extends BaseRequestDto {
      @IsString() requestedMessage: string;
      @IsOptional() @IsInt() connectorId?: number;
    }
    export class ResponseDto extends BaseResponseDto {
      @IsEnum(RegistrationStatus) status: RegistrationStatus;
    }
  }

  export namespace SetChargingProfile {
    export class RequestDto extends BaseRequestDto {
      @IsInt() connectorId: number;
      @ValidateNested()
      @Type(() => ChargingProfileDto)
      csChargingProfiles: ChargingProfileDto;
    }
    export class ResponseDto extends BaseResponseDto {
      @IsEnum(ChargingProfileStatus) status: ChargingProfileStatus;
    }
  }

  export namespace ClearChargingProfile {
    export class RequestDto extends BaseRequestDto {
      @IsOptional() @IsInt() id?: number;
      @IsOptional() @IsInt() connectorId?: number;
      @IsOptional()
      @IsEnum(ChargingProfilePurposeType)
      chargingProfilePurpose?: ChargingProfilePurposeType;
      @IsOptional() @IsInt() stackLevel?: number;
    }
    export class ResponseDto extends BaseResponseDto {
      @IsEnum(ClearChargingProfileStatus) status: ClearChargingProfileStatus;
    }
  }

  export namespace GetCompositeSchedule {
    export class RequestDto extends BaseRequestDto {
      @IsInt() connectorId: number;
      @IsInt() duration: number;
      @IsOptional()
      @IsEnum(ChargingRateUnitType)
      chargingRateUnit?: ChargingRateUnitType;
    }
    export class ChargingScheduleDto2 {
      @IsDateString() startSchedule: string;
      @IsInt() duration: number;
      @IsEnum(ChargingRateUnitType) chargingRateUnit: ChargingRateUnitType;
      @IsArray()
      @ValidateNested({ each: true })
      @Type(() => ChargingSchedulePeriodDto)
      chargingSchedulePeriod: ChargingSchedulePeriodDto[];
      @IsOptional() @IsNumber() minChargingRate?: number;
    }
    export class ResponseDto extends BaseResponseDto {
      @IsEnum(RegistrationStatus) status: RegistrationStatus;
      @IsOptional() @IsInt() connectorId?: number;
      @IsOptional()
      @ValidateNested()
      @Type(() => ChargingScheduleDto2)
      schedule?: ChargingScheduleDto2;
    }
  }

  export namespace DataTransfer {
    export class RequestDto extends BaseRequestDto {
      @IsOptional() @IsString() vendorId?: string;
      @IsOptional() @IsString() messageId?: string;
      @IsOptional() @IsString() data?: string;
    }
    export class ResponseDto extends BaseResponseDto {
      @IsEnum(RegistrationStatus) status: RegistrationStatus;
      @IsOptional() @IsString() data?: string;
    }
  }

  /* =========================
   * UNIVERSAL CALL CLASS
   * ========================= */

  export enum CallAction {
    Authorize = "Authorize",
    BootNotification = "BootNotification",
    Heartbeat = "Heartbeat",
    StatusNotification = "StatusNotification",
    StartTransaction = "StartTransaction",
    StopTransaction = "StopTransaction",
    MeterValues = "MeterValues",
    RemoteStartTransaction = "RemoteStartTransaction",
    RemoteStopTransaction = "RemoteStopTransaction",
    Reset = "Reset",
    ChangeAvailability = "ChangeAvailability",
    ChangeConfiguration = "ChangeConfiguration",
    ClearCache = "ClearCache",
    GetConfiguration = "GetConfiguration",
    UnlockConnector = "UnlockConnector",
    GetDiagnostics = "GetDiagnostics",
    DiagnosticsStatusNotification = "DiagnosticsStatusNotification",
    FirmwareStatusNotification = "FirmwareStatusNotification",
    UpdateFirmware = "UpdateFirmware",
    ReserveNow = "ReserveNow",
    CancelReservation = "CancelReservation",
    TriggerMessage = "TriggerMessage",
    SetChargingProfile = "SetChargingProfile",
    ClearChargingProfile = "ClearChargingProfile",
    GetCompositeSchedule = "GetCompositeSchedule",
    DataTransfer = "DataTransfer",
  }

  export const CallActionsWithoutResponse = [
    CallAction.StatusNotification,
    CallAction.MeterValues,
    CallAction.DiagnosticsStatusNotification,
    CallAction.FirmwareStatusNotification,
  ];

  // Type mapping for request/response DTOs
  export interface CallTypeMap {
    RemoteStartTransaction: {
      req: RemoteStartTransaction.RequestDto;
      res: RemoteStartTransaction.ResponseDto;
    };
    RemoteStopTransaction: {
      req: RemoteStopTransaction.RequestDto;
      res: RemoteStopTransaction.ResponseDto;
    };
    Reset: {
      req: Reset.RequestDto;
      res: Reset.ResponseDto;
    };
    ChangeAvailability: {
      req: ChangeAvailability.RequestDto;
      res: ChangeAvailability.ResponseDto;
    };
    ChangeConfiguration: {
      req: ChangeConfiguration.RequestDto;
      res: ChangeConfiguration.ResponseDto;
    };
    ClearCache: {
      req: ClearCache.RequestDto;
      res: ClearCache.ResponseDto;
    };
    GetConfiguration: {
      req: GetConfiguration.RequestDto;
      res: GetConfiguration.ResponseDto;
    };
    UnlockConnector: {
      req: UnlockConnector.RequestDto;
      res: UnlockConnector.ResponseDto;
    };
    GetDiagnostics: {
      req: GetDiagnostics.RequestDto;
      res: GetDiagnostics.ResponseDto;
    };
    ReserveNow: {
      req: ReserveNow.RequestDto;
      res: ReserveNow.ResponseDto;
    };
    CancelReservation: {
      req: CancelReservation.RequestDto;
      res: CancelReservation.ResponseDto;
    };
    TriggerMessage: {
      req: TriggerMessage.RequestDto;
      res: TriggerMessage.ResponseDto;
    };
    SetChargingProfile: {
      req: SetChargingProfile.RequestDto;
      res: SetChargingProfile.ResponseDto;
    };
    ClearChargingProfile: {
      req: ClearChargingProfile.RequestDto;
      res: ClearChargingProfile.ResponseDto;
    };
    GetCompositeSchedule: {
      req: GetCompositeSchedule.RequestDto;
      res: GetCompositeSchedule.ResponseDto;
    };
    DataTransfer: {
      req: DataTransfer.RequestDto;
      res: DataTransfer.ResponseDto;
    };
  }

  export class Call {
    @IsString()
    chargePointId: string;

    @IsEnum(CallAction)
    action: CallAction;

    @IsOptional()
    @ValidateNested()
    @Type(() => BaseRequestDto)
    req?: BaseRequestDto;

    @IsOptional()
    @ValidateNested()
    @Type(() => BaseResponseDto)
    res?: BaseResponseDto;

    // Полиморфный type-safe конструктор
    static create<T extends keyof CallTypeMap>(
      chargePointId: string,
      action: T,
      req: CallTypeMap[T]["req"],
      res?: CallTypeMap[T]["res"]
    ): Call {
      const call = new Call();
      call.chargePointId = chargePointId;
      call.action = action as CallAction;
      call.req = req;
      call.res = res;
      return call;
    }

    // Универсальный конструктор для всех методов
    static createGeneric(
      chargePointId: string,
      action: CallAction,
      req?: BaseRequestDto,
      res?: BaseResponseDto
    ): Call {
      const call = new Call();
      call.chargePointId = chargePointId;
      call.action = action;
      call.req = req;
      call.res = res;
      return call;
    }
  }

  /* =========================
   * UNIVERSAL EVENT CLASS
   * ========================= */

  export interface EventTypeMap {
    Authorize: {
      req: Authorize.RequestDto;
      res: Authorize.ResponseDto;
    };
    BootNotification: {
      req: BootNotification.RequestDto;
      res: BootNotification.ResponseDto;
    };
    Heartbeat: {
      req: Heartbeat.RequestDto;
      res: Heartbeat.ResponseDto;
    };
    StatusNotification: {
      req: StatusNotification.RequestDto;
      res: StatusNotification.ResponseDto;
    };
    StartTransaction: {
      req: StartTransaction.RequestDto;
      res: StartTransaction.ResponseDto;
    };
    StopTransaction: {
      req: StopTransaction.RequestDto;
      res: StopTransaction.ResponseDto;
    };
    MeterValues: {
      req: MeterValues.RequestDto;
      res: MeterValues.ResponseDto;
    };
    DiagnosticsStatusNotification: {
      req: DiagnosticsStatusNotification.RequestDto;
      res: DiagnosticsStatusNotification.ResponseDto;
    };
    FirmwareStatusNotification: {
      req: FirmwareStatusNotification.RequestDto;
      res: FirmwareStatusNotification.ResponseDto;
    };
    DataTransfer: {
      req: DataTransfer.RequestDto;
      res: DataTransfer.ResponseDto;
    };
  }

  export class Event {
    @IsString()
    chargePointId: string;

    @IsEnum(CallAction)
    action: CallAction;

    @IsOptional()
    @ValidateNested()
    @Type(() => BaseRequestDto)
    req?: BaseRequestDto;

    @IsOptional()
    @ValidateNested()
    @Type(() => BaseResponseDto)
    res?: BaseResponseDto;

    static create<T extends keyof EventTypeMap>(
      chargePointId: string,
      action: T,
      req: EventTypeMap[T]["req"],
      res?: EventTypeMap[T]["res"]
    ): Event {
      const event = new Event();
      event.chargePointId = chargePointId;
      event.action = action as unknown as CallAction;
      event.req = req;
      event.res = res;
      return event;
    }

    static createGeneric(
      chargePointId: string,
      action: CallAction,
      req?: BaseRequestDto,
      res?: BaseResponseDto
    ): Event {
      const event = new Event();
      event.chargePointId = chargePointId;
      event.action = action;
      event.req = req;
      event.res = res;
      return event;
    }
  }
}
