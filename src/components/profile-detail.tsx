import { Link } from '@tanstack/react-router';
import { format } from 'date-fns';
import { Building, CreditCard, Edit, IndianRupee, Mail, MapPin, Phone, Plus, Settings, Shield, Store, Wallet } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '~/context/auth/context';
import { AccountType } from '~/utills';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import { Mode } from '~/app-sidebar/mode';
import { Switch } from './ui/switch';

// Helper function to format dates
const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return format(date, 'PPP');
};

// Helper function to get initials from name
export const getInitials = (name: string) => {
    return name
        ?.split(' ')
        ?.map((n: string) => n[0])
        ?.join('')
        ?.toUpperCase();
};

// User Header Component
const UserHeader = ({
    name,
    email,
    editLink,
    balance,
    maxCredit,
    vendorId,
    clientId,
    walletId,
    isMaxCreditApproved,
    lastPendingTransaction,
    isMu,
    defaultMode,
    isSelfModeAllowed,
    onDefaultModeChange,
    onSelfModeAllowedChange
}: {
    name: string,
    email?: string,
    editLink?: string,
    vendorId?: string,
    clientId?: string,
    walletId?: string,
    balance?: number,
    maxCredit?: number,
    isMaxCreditApproved?: boolean,
    lastPendingTransaction?: number,
    isMu?: boolean,
    defaultMode?: 'vendor' | 'self',
    isSelfModeAllowed?: boolean,
    onDefaultModeChange?: (mode: 'vendor' | 'self') => void,
    onSelfModeAllowedChange?: (allowed: boolean) => void
}) => {
    const { accountType } = useAuth()
    const [open, setOpen] = useState(false)
    const dontShow = accountType == AccountType.BST && clientId

    return (
        <Card>
            <CardHeader className="pb-6">
                <div className="flex justify-between items-start">
                    <div className="flex items-center space-x-4">
                        <Avatar className="h-16 w-16 bg-primary/10">
                            <AvatarFallback className="text-lg">{getInitials(name)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <CardTitle className="text-2xl">{name}</CardTitle>
                            <div className="flex items-center text-sm text-muted-foreground mt-1">
                                <Mail className="mr-2 h-4 w-4" />
                                <span>{email}</span>
                            </div>
                        </div>
                    </div>

                    {/* Balance, Credit, and Mode Section */}


                    {/* Mode Settings Card */}
                    {(defaultMode !== undefined || isSelfModeAllowed !== undefined) && (
                        <div className="bg-purple-50 border border-purple-200 rounded-lg p-3 min-w-[240px] shadow-sm">
                            <div className="flex items-center space-x-2 mb-3">
                                <Settings className="h-4 w-4 text-purple-600" />
                                <span className="text-sm font-medium text-purple-800">Mode Settings</span>
                            </div>

                            {/* Default Mode */}
                            {defaultMode !== undefined && onDefaultModeChange && (
                                <div className="space-y-1.5">
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs text-purple-700">Default</span>
                                    </div>
                                    <Tabs
                                        value={defaultMode}
                                        onValueChange={(value) => onDefaultModeChange(value as Mode)}
                                        className="w-full"
                                    >
                                        <TabsList className="w-full h-8 p-0.5 bg-purple-100/50" >
                                            <TabsTrigger
                                                value={Mode.Vendor}
                                                className="flex-1 text-xs data-[state=active]:bg-white data-[state=active]:text-purple-900 data-[state=active]:shadow-sm"
                                                disabled={!isSelfModeAllowed}
                                            >
                                                Vendor
                                            </TabsTrigger>
                                            <TabsTrigger
                                                value={Mode.Self}
                                                className="flex-1 text-xs data-[state=active]:bg-white data-[state=active]:text-purple-900 data-[state=active]:shadow-sm"
                                                disabled={!isSelfModeAllowed}
                                            >
                                                Self
                                            </TabsTrigger>
                                        </TabsList>
                                    </Tabs>
                                </div>
                            )}

                            {/* Self Mode Toggle */}
                            {isSelfModeAllowed !== undefined && onSelfModeAllowedChange && (
                                <div className={defaultMode !== undefined ? "mt-3 pt-3 border-t border-purple-200" : ""}>
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs text-purple-700">Self Mode</span>
                                        <Switch
                                            checked={isSelfModeAllowed}
                                            onCheckedChange={onSelfModeAllowedChange}
                                            className="data-[state=checked]:bg-purple-600 h-5 scale-90"
                                        />
                                    </div>
                                    <div className="flex items-center space-x-1 mt-1">
                                        <div className={`h-1.5 w-1.5 rounded-full ${isSelfModeAllowed ? 'bg-green-500' : 'bg-gray-400'}`} />
                                        <span className={`text-[10px] ${isSelfModeAllowed ? 'text-green-600' : 'text-gray-500'}`}>
                                            {isSelfModeAllowed ? 'Allowed' : 'Restricted'}
                                        </span>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {editLink && (
                    <div className="flex items-center text-sm text-muted-foreground mt-1 space-x-2">
                        <Link to={editLink}>
                            <Edit className="text-[.65rem] text-gray-500" />
                        </Link>
                    </div>
                )}
            </CardHeader>
        </Card >
    );
};


// Contact Information Component
const ContactInfoCard = ({ email, contact }: { email?: string, contact?: string }) => {
    return (
        <Card className='pb-6'>
            <CardHeader>
                <CardTitle className="text-lg font-medium">Contact Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center">
                    <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>{contact}</span>
                </div>
                <div className="flex items-center">
                    <Mail className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>{email}</span>
                </div>
            </CardContent>
        </Card>
    );
};

// Address Information Component
const AddressCard = ({ address }: { address: { address: string, city: string, district: string, state: string, pincode: string } }) => {
    return (
        <Card className="pb-6">
            <CardHeader>
                <CardTitle className="text-lg font-medium">Address</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-start">
                    <Building className="h-4 w-4 mr-2 mt-1 text-muted-foreground" />
                    <span>{address?.address}</span>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center">
                        <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                        <span>{address?.city}</span>
                    </div>
                    <div>
                        <span className="text-muted-foreground">District:</span> {address?.district}
                    </div>
                    <div>
                        <span className="text-muted-foreground">State:</span> {address?.state}
                    </div>
                    <div>
                        <span className="text-muted-foreground">Pincode:</span> {address?.pincode}
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

// Account Details Component
const AccountDetailsCard = ({ _id, createdAt, updatedAt, ownerId, vendorId }: { _id: string, createdAt: string, updatedAt: string, ownerId: { _id: string }, vendorId?: { subdomain: string } }) => {
    return (
        <Card className="pb-6">
            <CardHeader>
                <CardTitle className="text-lg font-medium">Account Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                {vendorId?.subdomain ?
                    <div>
                        <div className="flex items-center">
                            <Store className="h-4 w-4 mr-2 text-muted-foreground" />
                            <span className="text-muted-foreground">Vendor Subdomain:</span>
                            <Badge variant="outline" className="ml-2">{vendorId?.subdomain}</Badge>
                        </div>
                    </div> : null
                }
                <Separator />
                <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                        <span className="text-muted-foreground">Client ID:</span>
                        <p className="font-mono text-xs mt-1 break-all">{_id}</p>
                    </div>
                    <div>
                        <span className="text-muted-foreground">Owner ID:</span>
                        <p className="font-mono text-xs mt-1 break-all">{ownerId?._id}</p>
                    </div>
                    <div>
                        <span className="text-muted-foreground">Created:</span>
                        <p>{createdAt && formatDate(createdAt)}</p>
                    </div>
                    <div>
                        <span className="text-muted-foreground">Last Updated:</span>
                        <p>{updatedAt && formatDate(updatedAt)}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
};

// Main User Profile Container
const UserProfile = ({ userData, editLink }: { userData: { name: string, email: string, contact: string, address: { address: string, city: string, district: string, state: string, pincode: string }, createdAt: string, updatedAt: string, _id: string, vendorId: { subdomain: string }, ownerId: { _id: string } }, editLink?: string }) => {
    const {
        name,
        email,
        contact,
        address,
        createdAt,
        updatedAt,
        _id,
        vendorId,
        ownerId,
    } = userData;

    return (
        <div className="max-w-4xl mx-10 space-y-3">
            {/* <UserHeader name={name} email={email} editLink={editLink} /> */}
            <ContactInfoCard email={email} contact={contact} />
            <AddressCard address={address} />
            {/* <AccountDetailsCard
                _id={_id}
                createdAt={createdAt}
                updatedAt={updatedAt}
                ownerId={ownerId}
                vendorId={vendorId}
            /> */}
        </div>
    );
};

// Page Container Component
const UserProfilePage = ({ userData, editLink }: { userData: { name: string, email: string, contact: string, address: { address: string, city: string, district: string, state: string, pincode: string }, createdAt: string, updatedAt: string, _id: string, vendorId: { subdomain: string }, ownerId: { _id: string } }, editLink?: string }) => {
    return (
        <div className="container py-5">
            <UserProfile userData={userData} editLink={editLink} />
        </div>
    );
};

export default UserProfilePage;

// Example usage:
// <UserProfilePage userData={userData} />

// You can also use individual components if needed:
export {
    AccountDetailsCard, AddressCard, ContactInfoCard, UserHeader, UserProfile
};

