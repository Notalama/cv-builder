import { FormProvider, useForm } from 'react-hook-form';
import CvBuilderForm from '../components/form';
import CvBuilderPreview from '../components/preview';
import { zodResolver } from '@hookform/resolvers/zod';
import { cvFormSchema, type CvFormValues } from '@/features/cv-builder/schema';

export default function CvBuilderPage() {
  const form = useForm<CvFormValues>({
    resolver: zodResolver(cvFormSchema),
    defaultValues: {
      fullName: '',
      role: '',
      email: '',
      phone: '',
      location: '',
      links: '',
      languages: [{ name: '', level: '' }],
      primarySkills: '',
      secondarySkills: '',
      domains: '',
      aboutMe: '',
      techPrinciples: '',
      projects: [
        { companyName: '', period: '', domain: '', description: '', technologies: '' }
      ],
    },
  });

  const previewData = form.watch()

  return (
    <div className="flex items-start justify-center gap-4">
      <FormProvider {...form}>
        <CvBuilderForm />
        <CvBuilderPreview data={previewData} />
      </FormProvider>
    </div>
  );
}
