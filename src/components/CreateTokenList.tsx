"use client";
import { toast } from "@/components/ui/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import { FileUploader, FileInput } from "@/components/extension/Fileupload";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "./ui/button";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useUploadTokenIcon } from "@/hooks/useUploadIcon";
import { createTokenAndAddLiquidity } from "@/hooks/wagmi/wagmi";
import { useEthersSigner } from "@/hooks/useEthersSigner";
import { juchainMain, juchaintest } from "@/config";
import { useCreateToken } from "@/hooks/useCreateToken";

export default function CreateToken({
  onClose,
  Confirm,
}: {
  onClose: () => void;
  Confirm: () => void;
}) {
  const [files, setFiles] = useState<File[] | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [tokenName, setTokenName] = useState("");
  const [tokenSymbol, setTokenSymbol] = useState("");
  const [totalSupply, setTotalSupply] = useState("");
  const [depositAmount, setDepositAmount] = useState("");
  const { mutate: upload, data: iconUrl } = useUploadTokenIcon();

  const signer = useEthersSigner({ chainId: juchaintest.id });

  const { mutate: saveToken, data: savedToken } = useCreateToken();

  // 计算当前价格：Deposit JU / Total Supply
  const currentPrice =
    totalSupply && depositAmount
      ? (Number(depositAmount) / Number(totalSupply)).toFixed(6)
      : null;

  const dropzoneOptions = {
    accept: {
      "image/*": [".jpg", ".jpeg", ".png", ".gif"],
    },
    multiple: false,
    maxFiles: 1,
    maxSize: 4 * 1024 * 1024, // 4MB
  };

  useEffect(() => {
    if (files && files.length > 0) {
      const file = files[0];
      const url = URL.createObjectURL(file);
      console.log("准备上传的文件：", file);
      setPreviewUrl(url);
      upload(file);

      return () => {
        URL.revokeObjectURL(url);
        setPreviewUrl(null);
      };
    } else {
      setPreviewUrl(null);
    }
  }, [files]);

  const handleClose = () => {
    setFiles(null);
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="flex flex-col text-green-500  bg-[url('/bg.png')]">
        <DialogHeader className="flex items-center justify-center">
          <DialogTitle>Create Your Token</DialogTitle>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Token Name
            </Label>
            <Input
              id="tokenname"
              placeholder="Please input your token name..."
              value={tokenName}
              onChange={(e) => setTokenName(e.target.value)}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="name" className="text-right">
              Token Symbol
            </Label>
            <Input
              id="tokensymbol"
              placeholder="Please input your token symbol..."
              value={tokenSymbol}
              onChange={(e) => setTokenSymbol(e.target.value)}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="username" className="text-right">
              Total Supply
            </Label>
            <Input
              id="totalsupply"
              placeholder="Please input your token amount..."
              value={totalSupply}
              onChange={(e) => setTotalSupply(e.target.value)}
              className="col-span-3"
            />
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="Profile" className="text-right col-span-1">
              Trading Pair:
            </Label>
            <Label htmlFor="Profile" className="text-left col-span-1">
              JU
            </Label>
          </div>
          <div className="grid grid-cols-4 items-center gap-4">
            <Label htmlFor="Profile" className="text-right whitespace-nowrap">
              Deposit Amount
            </Label>
            <Input
              id="depositAmount"
              placeholder="Enter the amount you want to add to the liquidity pool"
              value={depositAmount}
              onChange={(e) => setDepositAmount(e.target.value)}
              className="col-span-3"
            />
          </div>
        </div>

        <div className="flex justify-center items-center space-x-12">
          <div className="flex flex-col space-y-4">
            <FileUploader
              value={files}
              onValueChange={setFiles}
              dropzoneOptions={dropzoneOptions}
            >
              <div className="flex flex-col items-center">
                <h2 className="text-green-400 text-xl font-bold">Icon:</h2>
                <FileInput className="pt-2">
                  {previewUrl ? (
                    <div className="relative w-20 h-20 rounded-md overflow-hidden">
                      <Image
                        src={previewUrl}
                        alt={files?.[0]?.name || "Uploaded file"}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      className="h-20 w-20 text-sm text-gray-500"
                    >
                      Upload Icon
                    </Button>
                  )}
                </FileInput>
              </div>
            </FileUploader>
          </div>
          <div className="flex flex-col space-y-2 text-purple-600 text-xl font-bold">
            <h2>Your token:{tokenSymbol}</h2>
            <h2>Trading Pair: JU / {tokenSymbol}</h2>
            <h2>
              Current Price: {currentPrice ? `${currentPrice} JU` : "N/A"}
            </h2>
          </div>
        </div>

        <div className="flex items-center justify-between mx-8">
          <DialogClose asChild>
            <Button variant="destructive" size="lg" className="bg-purple-600">
              Cancel
            </Button>
          </DialogClose>
          <Button
            size="lg"
            onClick={async () => {
              // Trim input values
              const name = tokenName.trim();
              const symbol = tokenSymbol.trim();
              const supply = totalSupply.trim();
              const deposit = depositAmount.trim();
              if (!signer) {
                console.warn("Signer not ready");
                return;
              }
              try {
                const { tokenAddress, liquidityReceipt } =
                  await createTokenAndAddLiquidity(
                    signer,
                    name,
                    symbol,
                    supply,
                    deposit
                  );
                console.log("Created token:", tokenAddress, liquidityReceipt);
                saveToken({
                  token_address: tokenAddress,
                  token_name: name,
                  token_symbol: symbol,
                  decimals: 18,
                  total_supply: supply,
                  chain_id: juchaintest.id,
                  icon_url: iconUrl || "",
                });
                Confirm();
              } catch (error: any) {
                console.error("Create token and liquidity failed:", error);
                toast({
                  title: "Transaction Failed",
                  description: error.message ?? "Unknown error",
                });
              }
            }}
            disabled={
              !signer ||
              !tokenName.trim() ||
              !tokenSymbol.trim() ||
              !totalSupply.trim() ||
              !depositAmount.trim()
            }
          >
            Create
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
