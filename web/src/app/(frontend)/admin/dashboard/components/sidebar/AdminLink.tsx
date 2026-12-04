'use client'
import { SidebarMenuButton, SidebarMenuItem } from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { useFeatures } from "@/components/common/FeaturesProvider";

 
function AdminLink({ item, pathname }: { item: any, pathname: string }) {
  const features = useFeatures();
  const selected = pathname === item.url
  const comingSoon = item.feature && !features[item.feature as keyof typeof features]

  return ( 
    <SidebarMenuItem className={cn("pr-7", item.marginTop && 'mt-2', selected && "hover:text-pink-50")}>
      <SidebarMenuButton asChild className={cn("pl-7 rounded-l-none transition-colors hover:bg-pink-300", selected && "hover:text-pink-50")}>
        <Link 
          href={item.url} 
          className={("flex gap-3 " + (selected ? 'bg-pink-700 hover:bg-pink-700' : ''))}
        >
          <item.icon />
          <span>{item.title}</span>
          {comingSoon && <Badge variant="secondary" className="ml-auto">Em breve</Badge>}
        </Link>
      </SidebarMenuButton>
    </SidebarMenuItem>
   );
}

export default AdminLink;