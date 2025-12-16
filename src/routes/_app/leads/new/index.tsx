import { createFileRoute, useNavigate } from '@tanstack/react-router';
import { useState, useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useCreateLead, useCheckDuplicate } from 'services/lead.service';
import { Card, CardContent, CardHeader, CardTitle } from '~/components/ui/card';
import { Button } from '~/components/ui/button';
import { Input } from '~/components/ui/input';
import { Textarea } from '~/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '~/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '~/components/ui/select';
import { Alert, AlertDescription } from '~/components/ui/alert';
import { toast } from 'sonner';
import { AlertCircle, ArrowLeft } from 'lucide-react';
import { useQueryClient } from '@tanstack/react-query';
import { useDebounce } from '~/hooks/use-debounce';
import { TSelect } from '~/components/tselect';

import { PageContainer } from '~/components/page-container';

export const Route = createFileRoute('/_app/leads/new/')({
  component: NewLeadComponent,
});

const leadSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  phoneNumber: z.string().min(10, 'Valid phone number is required'),
  alternateNo: z.string().optional(),
  whatsappNo: z.string().optional(),
  email: z.string().email('Valid email is required').optional().or(z.literal('')),
  firstSource: z.enum(['myOperator', 'website', 'facebook', 'indiaMart',]),
  assignedTo: z.string().optional(),
  companyName: z.string().optional(),
  description: z.string().optional(),
  // Dynamic fields
  campaignName: z.string().optional(),
  adSetName: z.string().optional(),
  inquiryId: z.string().optional(),
  productCategory: z.string().optional(),
  page: z.string().optional(),
  utmCampaign: z.string().optional(),
  callSource: z.string().optional(),
  callDuration: z.string().optional(),
});

type LeadFormValues = z.infer<typeof leadSchema>;

function NewLeadComponent() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [selectedSource, setSelectedSource] = useState<string>('myOperator');
  const [duplicateCheckEnabled, setDuplicateCheckEnabled] = useState(false);

  const form = useForm<LeadFormValues>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: '',
      phoneNumber: '',
      alternateNo: '',
      whatsappNo: '',
      email: '',
      firstSource: 'myOperator',
      description: '',
    },
  });

  const phoneNumber = form.watch('phoneNumber');
  const email = form.watch('email');
  const debouncedPhone = useDebounce(phoneNumber, 500);
  const debouncedEmail = useDebounce(email, 500);
  const whatsappNo = form.watch("whatsappNo");


  // Check for duplicates
  const { data: duplicates } = useCheckDuplicate(
    debouncedPhone,
    debouncedEmail,
    duplicateCheckEnabled && (!!debouncedPhone || !!debouncedEmail)
  );

  useEffect(() => {
    if (debouncedPhone || debouncedEmail) {
      setDuplicateCheckEnabled(true);
    }
  }, [debouncedPhone, debouncedEmail]);

  useEffect(() => {
    if (whatsappNo?.length != 10) {
      form.setValue("whatsappNo", phoneNumber);
    }
  }, [phoneNumber, form.setValue]);


  const createMutation = useCreateLead({
    onSuccess: () => {
      toast.success('Lead created successfully');
      queryClient.invalidateQueries({ queryKey: ['leads'] });
      navigate({ to: '/leads' });
    },
    onError: (error: any) => {
      toast.error(error?.message || 'Failed to create lead');
    },
  });

  const onSubmit = (data: LeadFormValues) => {
    createMutation.mutate(data);
  };





  const renderDynamicFields = () => {
    switch (selectedSource) {
      case 'facebook':
        return (
          <>
            <FormField
              control={form.control}
              name="campaignName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Campaign Name</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Enter campaign name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="adSetName"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Ad Set Name</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Enter ad set name" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </>
        );
      case 'indiaMart':
        return (
          <>
            <FormField
              control={form.control}
              name="inquiryId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Inquiry ID</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Enter inquiry ID" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="productCategory"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Category</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="certificates">Certificates</SelectItem>
                      <SelectItem value="id-cards">ID Cards</SelectItem>
                      <SelectItem value="services">Services</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
          </>
        );
      case 'website':
        return (
          <>
            <FormField
              control={form.control}
              name="page"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Page</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select page" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="home">Home</SelectItem>
                      <SelectItem value="contact">Contact</SelectItem>
                      <SelectItem value="products">Products</SelectItem>
                      <SelectItem value="pricing">Pricing</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="utmCampaign"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>UTM Campaign</FormLabel>
                  <FormControl>
                    <Input {...field} placeholder="Enter UTM campaign" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </>
        );
      case 'myOperator':
        return (
          <>
            <FormField
              control={form.control}
              name="callSource"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Call Source</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value}>
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select source" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="direct">Direct Call</SelectItem>
                      <SelectItem value="referral">Referral</SelectItem>
                      <SelectItem value="advertisement">Advertisement</SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="callDuration"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Call Duration (seconds)</FormLabel>
                  <FormControl>
                    <Input {...field} type="number" placeholder="Enter duration" />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <PageContainer title='Add New Lead' breadcrumbs={[{ title: 'Leads', href: '/leads' }, { title: 'Add' }]} >
      {duplicates && duplicates.length > 0 && (
        <Alert className="border-yellow-500 bg-yellow-50 mb-4">
          <AlertCircle className="h-4 w-4 text-yellow-600" />
          <AlertDescription className="text-yellow-800">
            <strong>Duplicate lead found!</strong> A lead with this phone number or email already exists.
            <div className="mt-2">
              {duplicates.map((dup: any) => (
                <div key={dup._id} className="text-sm">
                  {dup.name} - {dup.phoneNumber} ({dup.currentStage})
                </div>
              ))}
            </div>
          </AlertDescription>
        </Alert>
      )}

      {/* Form */}
      <Card>
        <CardHeader>
          <CardTitle>Lead Information</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 pb-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Full Name *</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Enter full name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phoneNumber"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Mobile Number *</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Enter mobile number" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="alternateNo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Alternate Number</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Enter alternate number" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="whatsappNo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>WhatsApp Number</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Enter WhatsApp number (can be same as mobile)" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input {...field} type="email" placeholder="Enter email" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="firstSource"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Lead Source *</FormLabel>
                      <Select
                        onValueChange={(value) => {
                          field.onChange(value);
                          setSelectedSource(value);
                        }}
                        value={field.value}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select source" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="facebook">Facebook</SelectItem>
                          <SelectItem value="indiaMart">IndiaMART</SelectItem>
                          <SelectItem value="website">Website</SelectItem>
                          <SelectItem value="myOperator">Direct Call</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="companyName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Company Name</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Enter company name" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="assignedTo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Assign To</FormLabel>
                      <FormControl>
                        <Input {...field} placeholder="Enter assigned staff ID" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Dynamic Fields Based on Source */}
                {renderDynamicFields()}
              </div>

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Initial Notes</FormLabel>
                    <FormControl>
                      <Textarea
                        {...field}
                        placeholder="Enter any initial notes about this lead"
                        rows={4}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="flex gap-4">
                <Button
                  type="submit"
                  disabled={createMutation.isPending}
                >
                  {createMutation.isPending ? 'Saving...' : 'Save Lead'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate({ to: '/leads' })}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </PageContainer>
  );
}
