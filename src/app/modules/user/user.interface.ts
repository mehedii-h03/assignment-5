export enum Role {
  ADMIN = "ADMIN",
  RIDER = "RIDER",
  DRIVER = "DRIVER",
}

export enum Gender {
  MALE = "MALE",
  FEMALE = "FEMALE",
  OTHER = "OTHER",
}

export interface IAuthProvider {
  provider: "google" | "credentials";
  providerId: string;
}

export interface IUser {
  _id: string;
  name: string;
  email: string;
  password: string;
  phone?: string;
  age?: number;
  gender?: "male" | "female" | "other";
  profileImage?: string;

  role: Role;
  isBlocked: boolean;

  createdAt: Date;
  updatedAt: Date;

  // Rider-specific
  riderProfile?: {
    totalRides: number;
    cancelCount: number;
  };

  // Driver-specific
  driverProfile?: {
    isApproved: boolean;
    isAvailable: boolean;
    currentRideId?: string | null;
    vehicle: {
      type: string;
      model: string;
      plateNumber: string;
      color?: string;
    };
    licenseNumber?: string;
    earnings: number;
  };

  auths: IAuthProvider[];
}
