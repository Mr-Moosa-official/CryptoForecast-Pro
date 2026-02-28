import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Skeleton } from '../ui/skeleton';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { AlertCircle } from 'lucide-react';

type AiAnalysisCardProps = {
  initialAnalysis: string;
  initialAnalysisError?: string;
  predictionExplanation?: string;
  isLoading: boolean;
  error?: string;
};

const AnalysisContent = ({ content }: { content: string }) => (
  <p className="text-sm text-muted-foreground leading-relaxed">{content}</p>
);

const LoadingSkeleton = () => (
  <div className="space-y-2">
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-full" />
    <Skeleton className="h-4 w-3/4" />
  </div>
);

export function AiAnalysisCard({
  initialAnalysis,
  initialAnalysisError,
  predictionExplanation,
  isLoading,
  error,
}: AiAnalysisCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>AI-Powered Analysis</CardTitle>
        <CardDescription>
          Natural language insights from our AI models.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="technical">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="technical">Technical</TabsTrigger>
            <TabsTrigger value="forecast">Forecast</TabsTrigger>
          </TabsList>
          <TabsContent value="technical" className="mt-4">
            {initialAnalysisError ? (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{initialAnalysisError}</AlertDescription>
              </Alert>
            ) : (
              <AnalysisContent content={initialAnalysis} />
            )}
          </TabsContent>
          <TabsContent value="forecast" className="mt-4">
            {isLoading ? (
              <LoadingSkeleton />
            ) : error ? (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : predictionExplanation ? (
              <AnalysisContent content={predictionExplanation} />
            ) : (
              <p className="text-sm text-muted-foreground">
                Generate a forecast to see the AI-powered explanation.
              </p>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
