'use client';

import React, { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { generatePrediction, type PredictionState } from '@/app/actions';
import type { BitcoinDataPoint } from '@/lib/data';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Wand2 } from 'lucide-react';
import { SidebarGroup, SidebarGroupContent } from '../ui/sidebar';
import { useToast } from '@/hooks/use-toast';

type PredictionFormProps = {
  latestData: BitcoinDataPoint;
  setIsLoading: (isLoading: boolean) => void;
  setPredictionResult: (result: PredictionState | null) => void;
};

const formSchema = z.object({
  horizon: z.string().min(1, 'Please select a horizon.'),
});

const initialState: PredictionState = {};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full" disabled={pending}>
      <Wand2 className="mr-2 h-4 w-4" />
      {pending ? 'Generating...' : 'Generate Forecast'}
    </Button>
  );
}

export function PredictionForm({
  latestData,
  setIsLoading,
  setPredictionResult,
}: PredictionFormProps) {
  const { toast } = useToast();
  const [state, formAction] = useActionState(generatePrediction, initialState);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      horizon: '7',
    },
  });

  React.useEffect(() => {
    setIsLoading(false);
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Prediction Error',
        description: state.error,
      });
      setPredictionResult(state);
    } else if (state.predictedData) {
      setPredictionResult(state);
      toast({
        title: 'Forecast Generated',
        description: 'The price prediction has been updated on the chart.',
      });
    }
  }, [state, setIsLoading, setPredictionResult, toast]);

  const onAction = (formData: FormData) => {
    setIsLoading(true);
    setPredictionResult(null); // Clear previous results
    formData.append('currentData', JSON.stringify(latestData));
    formAction(formData);
  };

  return (
    <Form {...form}>
      <form action={onAction}>
        <SidebarGroup>
          <SidebarGroupContent>
            <div className="space-y-4">
              <FormField
                control={form.control}
                name="horizon"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Prediction Horizon</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      name={field.name}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a time frame" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="7">7 Days</SelectItem>
                        <SelectItem value="14">14 Days</SelectItem>
                        <SelectItem value="30">30 Days</SelectItem>
                      </SelectContent>
                    </Select>
                  </FormItem>
                )}
              />
              <SubmitButton />
            </div>
          </SidebarGroupContent>
        </SidebarGroup>
      </form>
    </Form>
  );
}
