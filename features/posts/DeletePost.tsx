'use client';

import { deletePost } from "@/actions/post";
import { Button, Dialog, DialogActions, DialogContent, DialogTitle } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import useToggle from "@/hooks/useToggle";

// ----------------------------------------------------------------------

export default function DeletePost({ postId, title } : { postId: string, title: string }) {
  const { toggle: open, onOpen: openDialog, onClose: closeDialog } = useToggle();

  const handleRemove = async () => {
    closeDialog()
    console.log("remove post:", postId)
    try {
      await deletePost(postId);
    } catch (error) {
      console.error("Caught error:", error);
    }
  }

  return <>
    <Button
      size="small"
      color="error"
      onClick={openDialog}
      startIcon={<DeleteIcon />}
      sx={{
        lineHeight: 'initial',
      }}
    >
      Delete
    </Button>
    {open && (
      <Dialog open={open}
        fullWidth
        maxWidth="xs"
        onClose={closeDialog}
      >
        <DialogTitle sx={{ color: 'red' }}>Delete Post</DialogTitle>
        <DialogContent sx={{ py: 0 }}>
          Are you sure you want to delete the post
          &nbsp;"<span style={{ color: 'red' }}>{title}</span>"&nbsp;
          ?
        </DialogContent>
        <DialogActions sx={{ gap: 1, p: 2 }}>
          <Button
            size="small"
            variant="contained"
            color="inherit"
            onClick={closeDialog}
          >
            Cancel
          </Button>
          <Button
            size="small"
            variant="contained"
            color="error"
            onClick={handleRemove}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    )}
  </>
}
