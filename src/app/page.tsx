import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Slider } from "@/components/ui/slider";

export default function HomePage() {
  return (
    <div className="flex flex-col lg:flex-row gap-8 p-4 md:p-8">
      {/* Left Side: Generation Settings */}
      <Card className="w-full lg:w-1/3">
        <CardHeader>
          <CardTitle>画像生成設定</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="prompt">プロンプト</Label>
            <Textarea id="prompt" placeholder="かわいいアニメ風の女の子..." className="h-32" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="negative-prompt">ネガティブプロンプト</Label>
            <Textarea id="negative-prompt" placeholder="低品質、変な手..." className="h-24" />
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label htmlFor="width">幅</Label>
              <span>1024</span>
            </div>
            <Slider id="width" defaultValue={[1024]} min={512} max={2048} step={64} />
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label htmlFor="height">高さ</Label>
              <span>1024</span>
            </div>
            <Slider id="height" defaultValue={[1024]} min={512} max={2048} step={64} />
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label htmlFor="steps">ステップ数</Label>
              <span>28</span>
            </div>
            <Slider id="steps" defaultValue={[28]} min={10} max={100} step={1} />
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label htmlFor="guidance-scale">ガイダンススケール</Label>
              <span>7.5</span>
            </div>
            <Slider id="guidance-scale" defaultValue={[7.5]} min={1} max={20} step={0.5} />
          </div>
          <Button className="w-full" size="lg">
            生成する
          </Button>
        </CardContent>
      </Card>

      {/* Right Side: Image Preview */}
      <div className="w-full lg:w-2/3 flex flex-col gap-4">
        <Card className="flex-grow">
          <CardContent className="p-4 flex items-center justify-center h-full">
            <div className="w-full h-full bg-gray-100 dark:bg-gray-800 rounded-lg flex items-center justify-center">
              <p className="text-gray-500">ここに生成された画像が表示されます</p>
            </div>
          </CardContent>
        </Card>
        <div className="flex gap-4">
          <Button variant="outline" className="w-full">保存</Button>
          <Button variant="secondary" className="w-full">動画にする (サブスク限定)</Button>
        </div>
      </div>
    </div>
  );
}